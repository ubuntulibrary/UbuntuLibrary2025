import fs from "node:fs";
import path from "node:path";
import { collectConsole, evaluate, launchChrome, navigate } from "./cdp-client.mjs";

const baseUrl = (process.argv[2] || "http://127.0.0.1:3100").replace(/\/$/, "");
const outputPath = process.argv[3] || "/tmp/opencode/phase-10-browser-qa.json";
const widths = [390, 640, 768, 1024, 1280, 1440, 1920];
const themes = ["light", "dark"];
const pages = [
  "/",
  "/high-school",
  "/high-school/history",
  "/high-school/history/sss-1",
  "/high-school/civic-education",
  "/philosophy",
  "/definitely-missing-route",
  "/high-school/history/sss-1/reader/1",
  "/high-school/history/sss-1/reader/8",
  "/high-school/history/sss-1/reader/999",
];

const failures = [];
const warnings = [];
const checks = [];
const performance = [];
const consoleEvents = [];
const requestUrls = new Map();
let pageConsole = [];

function check(condition, message) {
  if (!condition) failures.push(message);
}

function isReaderRoute(route) {
  return route.includes("/reader/");
}

function isInvalidReader(route) {
  return route.endsWith("/reader/999");
}

function isMissingRoute(route) {
  return route === "/definitely-missing-route";
}

const layoutExpression = `(() => {
  const visible = (el) => {
    const rect = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    if (rect.width <= 0 || rect.height <= 0 || style.visibility === "hidden" || style.display === "none") return false;
    if (style.clip === "rect(0px, 0px, 0px, 0px)" || style.clipPath === "inset(50%)") return false;
    let ancestor = el.parentElement;
    while (ancestor) {
      if (ancestor.getAttribute("aria-hidden") === "true" || ancestor.hasAttribute("inert")) return false;
      ancestor = ancestor.parentElement;
    }
    return true;
  };
  const interactive = [...document.querySelectorAll('a[href],button,input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(visible);
  const unlabeled = interactive
    .filter((el) => {
      const label = (el.innerText || "").trim() || el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || el.getAttribute("title") || (el.tagName === "INPUT" ? el.getAttribute("placeholder") : "");
      return !label;
    })
    .map((el) => el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + (el.className && typeof el.className === "string" ? "." + el.className.split(" ").slice(0, 2).join(".") : ""));
  const smallTargets = interactive
    .filter((el) => !el.closest('nav[aria-label="Breadcrumb"]'))
    .filter((el) => {
      const rect = el.getBoundingClientRect();
      return rect.width < 24 || rect.height < 24;
    })
    .map((el) => ({ tag: el.tagName.toLowerCase(), label: (el.innerText || el.getAttribute("aria-label") || "").trim().slice(0, 40), width: Math.round(el.getBoundingClientRect().width), height: Math.round(el.getBoundingClientRect().height) }));
  const parseColor = (value) => {
    const match = value.match(/rgba?\\(([^)]+)\\)/);
    if (!match) return null;
    const parts = match[1].split(",").map((part) => parseFloat(part));
    return { r: parts[0], g: parts[1], b: parts[2], a: parts[3] === undefined ? 1 : parts[3] };
  };
  const luminance = (color) => {
    const values = [color.r, color.g, color.b].map((value) => {
      const normalized = value / 255;
      return normalized <= 0.03928 ? normalized / 12.92 : Math.pow((normalized + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * values[0] + 0.7152 * values[1] + 0.0722 * values[2];
  };
  const contrast = (foreground, background) => {
    const a = luminance(foreground);
    const b = luminance(background);
    return Math.round(((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)) * 100) / 100;
  };
  const textNode = document.querySelector("main p") || document.querySelector("main h1") || document.querySelector("body");
  const foreground = parseColor(getComputedStyle(textNode).color) || { r: 0, g: 0, b: 0, a: 1 };
  let backgroundElement = textNode;
  let background = null;
  while (backgroundElement && !background) {
    const candidate = parseColor(getComputedStyle(backgroundElement).backgroundColor);
    if (candidate && candidate.a > 0) background = candidate;
    backgroundElement = backgroundElement.parentElement;
  }
  background = background || { r: 255, g: 255, b: 255, a: 1 };
  const navigation = performance.getEntriesByType("navigation")[0];
  return {
    h1: [...document.querySelectorAll("h1")].filter(visible).map((el) => el.innerText.trim()),
    mainCount: document.querySelectorAll("main").length,
    navCount: [...document.querySelectorAll("nav")].filter(visible).length,
    globalNavCount: [...document.querySelectorAll('nav[aria-label="Primary navigation"],nav[aria-label="Mobile navigation"]')].filter(visible).length,
    footerCount: [...document.querySelectorAll("footer")].filter(visible).length,
    skipLink: Boolean(document.querySelector('a[href="#main-content"]')),
    readerHeaderHeight: Math.round(document.querySelector("header")?.getBoundingClientRect().height ?? 0),
    viewerHeight: Math.round(document.querySelector('section[aria-label="PDF document viewer"]')?.getBoundingClientRect().height ?? 0),
    horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    unlabeled,
    smallTargets,
    textContrast: contrast(foreground, background),
    readerLinks: [...document.querySelectorAll('a[aria-label="Previous Chapter"],a[aria-label="Next Chapter"]')].map((el) => el.getAttribute("aria-label")),
    comingSoonCount: (document.body.innerText.match(/Coming Soon/g) || []).length,
    searchHelp: document.querySelector("#subject-search-help")?.innerText || null,
    subjectLinks: [...document.querySelectorAll('main a[href^="/high-school/"]')].filter((el) => !el.getAttribute("href").includes("/sss-") && !el.getAttribute("href").includes("/reader/")).length,
    navigation: navigation ? { responseEnd: Math.round(navigation.responseEnd), domContentLoaded: Math.round(navigation.domContentLoadedEventEnd), load: Math.round(navigation.loadEventEnd) } : null,
  };
})()`;

const chrome = await launchChrome();
const stopConsole = collectConsole(chrome, pageConsole);
chrome.on("Network.requestWillBeSent", (params) => requestUrls.set(params.requestId, params.request.url));

try {
  await chrome.send("Page.enable");
  await chrome.send("Runtime.enable");
  await chrome.send("Log.enable");
  await chrome.send("Network.enable");

  for (const theme of themes) {
    await chrome.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-color-scheme", value: theme }],
    });
    for (const width of widths) {
      const windowHeight = width <= 640 ? 844 : 900;
      await chrome.send("Emulation.setDeviceMetricsOverride", {
        width,
        height: windowHeight,
        deviceScaleFactor: 1,
        mobile: width <= 640,
      });
      for (const route of pages) {
        pageConsole = [];
        const label = `${theme}:${width}:${route}`;
        await navigate(chrome, `${baseUrl}${route}`);
        const data = await evaluate(chrome, layoutExpression);
        checks.push({ label, ...data });

        const reader = isReaderRoute(route);
        const invalid = isInvalidReader(route);
        const missing = isMissingRoute(route);

        check(data.mainCount === 1, `${label}: expected exactly one main, got ${data.mainCount}`);
        check(data.h1.length === 1, `${label}: expected exactly one visible h1, got ${data.h1.length}`);
        check(!data.horizontalOverflow, `${label}: horizontal overflow ${data.scrollWidth}px > ${data.innerWidth}px`);
        check(data.unlabeled.length === 0, `${label}: unlabeled controls ${data.unlabeled.join(", ")}`);
        check(data.smallTargets.length === 0, `${label}: undersized targets ${JSON.stringify(data.smallTargets)}`);
        check(data.textContrast >= 4.5, `${label}: text contrast ${data.textContrast}`);

        if (reader) {
          check(data.globalNavCount === 0, `${label}: reader should not render global nav`);
          check(data.footerCount === 0, `${label}: reader should not render global footer`);
          check(!data.skipLink, `${label}: reader should not render global skip link`);
          if (!invalid) {
            check(data.readerHeaderHeight <= 96, `${label}: reader header ${data.readerHeaderHeight}px exceeds 96px budget`);
            check(data.viewerHeight >= windowHeight - 120, `${label}: viewer ${data.viewerHeight}px is below ${windowHeight - 120}px budget`);
          }
          if (invalid) check(data.h1[0] === "Chapter not found", `${label}: invalid chapter h1 was ${data.h1[0]}`);
        } else {
          check(data.navCount >= 1, `${label}: global nav missing`);
          check(data.footerCount === 1, `${label}: global footer missing`);
          check(data.skipLink, `${label}: skip link missing`);
          if (route === "/philosophy") check(data.comingSoonCount === 1, `${label}: Coming Soon count ${data.comingSoonCount}`);
          if (missing) check(data.h1[0] === "Page not found", `${label}: 404 h1 was ${data.h1[0]}`);
        }

        const consoleFailures = pageConsole.filter((event) => {
          const text = event.text || "";
          const url = event.url || requestUrls.get(event.requestId) || "";
          if (missing && text.includes("404")) return false;
          if (/high-school-books|unpkg\.com|pdf\.worker|pdfjs|Failed to load resource/i.test(`${text} ${url}`)) {
            warnings.push(`${label}: external PDF/network warning: ${text}`);
            return false;
          }
          return event.type === "error";
        });
        check(consoleFailures.length === 0, `${label}: console errors ${JSON.stringify(consoleFailures)}`);
        consoleEvents.push(...pageConsole.map((event) => ({ label, ...event, url: event.url || requestUrls.get(event.requestId) || null })));
        if (data.navigation) {
          performance.push({ label, ...data.navigation });
        }
      }
    }
  }

  await chrome.send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await navigate(chrome, `${baseUrl}/`);
  const menuVisibleExpression = `(() => { const el = document.querySelector("#mobile-navigation"); if (!el) return false; const style = getComputedStyle(el); return style.display !== "none" && style.visibility !== "hidden" && el.getBoundingClientRect().height > 1; })()`;
  const menuBefore = await evaluate(chrome, menuVisibleExpression);
  await evaluate(chrome, `document.querySelector("#mobile-menu-toggle")?.focus()`);
  await chrome.send("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13, text: "\r", unmodifiedText: "\r" });
  await chrome.send("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13 });
  await evaluate(chrome, "new Promise(resolve => setTimeout(resolve, 300))");
  const menuOpened = await evaluate(chrome, menuVisibleExpression);
  for (const type of ["keyDown", "keyUp"]) {
    await chrome.send("Input.dispatchKeyEvent", { type, key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  }
  await evaluate(chrome, "new Promise(resolve => setTimeout(resolve, 300))");
  const menuClosed = await evaluate(chrome, menuVisibleExpression);
  const focusReturned = await evaluate(chrome, `document.activeElement?.id || ""`);
  check(menuBefore === false, `mobile menu initially visible: ${menuBefore}`);
  check(menuOpened === true, `Enter did not open mobile menu: ${menuOpened}`);
  check(menuClosed === false, `Escape did not close mobile menu: ${menuClosed}`);
  check(focusReturned === "mobile-menu-toggle", `focus after Escape was ${focusReturned}`);

  await chrome.send("Emulation.setDeviceMetricsOverride", { width: 1024, height: 900, deviceScaleFactor: 1, mobile: false });
  await navigate(chrome, `${baseUrl}/high-school`);
  const searchBefore = await evaluate(chrome, `document.querySelector("#subject-search-help")?.innerText || ""`);
  await evaluate(chrome, `document.querySelector("#subject-search")?.focus()`);
  await chrome.send("Input.insertText", { text: "history" });
  await evaluate(chrome, "new Promise(resolve => setTimeout(resolve, 250))");
  const searchAfter = await evaluate(chrome, `document.querySelector("#subject-search-help")?.innerText || ""`);
  const searchCards = await evaluate(chrome, `document.querySelectorAll('main a[href="/high-school/history"]').length`);
  check(searchBefore === "Showing 15 of 15 subjects", `initial search help was ${searchBefore}`);
  check(searchAfter === "Showing 1 of 15 subjects", `filtered search help was ${searchAfter}`);
  check(searchCards === 1, `filtered subject cards ${searchCards}`);

  for (const [chapter, expected] of [
    ["1", ["Next Chapter"]],
    ["8", ["Previous Chapter", "Next Chapter"]],
    ["15", ["Previous Chapter"]],
  ]) {
    await navigate(chrome, `${baseUrl}/high-school/history/sss-1/reader/${chapter}`);
    await evaluate(chrome, "new Promise(resolve => setTimeout(resolve, 800))");
    const links = await evaluate(chrome, `[...document.querySelectorAll('a[aria-label="Previous Chapter"],a[aria-label="Next Chapter"]')].map(el => el.getAttribute("aria-label"))`);
    check(JSON.stringify(links) === JSON.stringify(expected), `reader/${chapter} nav links ${JSON.stringify(links)}`);
  }

  await chrome.send("Emulation.setEmulatedMedia", {
    features: [
      { name: "prefers-color-scheme", value: "light" },
      { name: "prefers-reduced-motion", value: "reduce" },
    ],
  });
  await navigate(chrome, `${baseUrl}/`);
  const reducedMotion = await evaluate(chrome, `(() => {
    const elements = [...document.querySelectorAll('a,button')].slice(0, 20);
    return elements.map(el => {
      const style = getComputedStyle(el);
      return Math.max(parseFloat(style.animationDuration) || 0, parseFloat(style.transitionDuration) || 0);
    });
  })()`);
  check(reducedMotion.every((duration) => duration <= 0.01), `reduced motion durations ${JSON.stringify(reducedMotion)}`);

  const loadTimes = performance.map((item) => item.load).filter((value) => Number.isFinite(value)).sort((a, b) => a - b);
  const p95 = loadTimes.length ? loadTimes[Math.ceil(loadTimes.length * 0.95) - 1] : null;
  if (p95 !== null) check(p95 <= 5000, `local navigation p95 load ${p95}ms exceeded 5000ms`);

  const summary = {
    baseUrl,
    navigations: checks.length,
    widths,
    themes,
    pages,
    performanceSamples: performance.length,
    loadP95Ms: p95,
    failures,
    warnings: [...new Set(warnings)],
    checks,
    performance,
    consoleEvents,
  };
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(summary, null, 2));

  console.log(`base_url=${baseUrl}`);
  console.log(`navigations=${checks.length}`);
  console.log(`performance_samples=${performance.length}`);
  console.log(`load_p95_ms=${p95}`);
  console.log(`console_warnings=${summary.warnings.length}`);
  console.log(`browser_qa=${failures.length === 0 ? "PASS" : "FAIL"}`);
  console.log(`details=${outputPath}`);
  for (const failure of failures) console.error(`FAIL: ${failure}`);
} finally {
  stopConsole();
  await chrome.close();
}
