import fs from "node:fs";
import path from "node:path";
import { evaluate, launchChrome, navigate } from "./cdp-client.mjs";

const baseUrl = (process.argv[2] || "http://127.0.0.1:3100").replace(/\/$/, "");
const outputPath = process.argv[3] || "/tmp/opencode/phase-10-pdf-render.json";
const timeoutMs = Number(process.argv[4] || 45000);
const pages = [
  "/high-school/history/sss-1/reader/1",
  "/high-school/mathematics/sss-1/reader/1",
  "/high-school/english/sss-1/reader/1",
  "/high-school/civic-education/reader/1",
];
const pdfUrls = [
  "https://high-school-books.vercel.app/History/SSS%201/Chapter%201.pdf",
  "https://high-school-books.vercel.app/Mathematics/SSS%201/Chapter%201.pdf",
  "https://high-school-books.vercel.app/English/SSS%201/Chapter%201.pdf",
  "https://high-school-books.vercel.app/Civic-Education/Chapter%201.pdf",
];

const results = [];
const failures = [];

async function probePdf(url) {
  const started = Date.now();
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
    const body = await response.arrayBuffer();
    return {
      url,
      status: response.status,
      contentType: response.headers.get("content-type"),
      bytes: body.byteLength,
      elapsedMs: Date.now() - started,
    };
  } catch (error) {
    return { url, status: null, contentType: null, bytes: 0, elapsedMs: Date.now() - started, error: String(error) };
  }
}

const pdfProbes = [];
for (const url of pdfUrls) pdfProbes.push(await probePdf(url));

const chrome = await launchChrome();
try {
  await chrome.send("Page.enable");
  await chrome.send("Runtime.enable");
  await chrome.send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });

  for (const route of pages) {
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      const started = Date.now();
      await navigate(chrome, `${baseUrl}${route}`);
      let canvas = null;
      while (Date.now() - started < timeoutMs) {
        canvas = await evaluate(chrome, `(() => {
          const canvas = document.querySelector('[aria-label="PDF document viewer"] canvas') || document.querySelector("canvas");
          if (!canvas || !canvas.getBoundingClientRect().width) return null;
          return { width: canvas.width, height: canvas.height, cssWidth: Math.round(canvas.getBoundingClientRect().width) };
        })()`);
        if (canvas) break;
        await evaluate(chrome, "new Promise(resolve => setTimeout(resolve, 1000))");
      }
      const state = await evaluate(chrome, `(() => ({
        title: document.title,
        loading: document.body.innerText.includes("Loading"),
        alerts: [...document.querySelectorAll('[role="alert"]')].map(el => el.innerText.trim()),
        viewer: Boolean(document.querySelector('[aria-label="PDF document viewer"]')),
      }))()`);
      const success = Boolean(canvas) && !state.alerts.length;
      results.push({ route, attempt, elapsedMs: Date.now() - started, success, canvas, ...state });
      if (success) break;
    }
    if (!results.at(-1).success) failures.push(`${route}: no PDF canvas after 2 attempts`);
  }

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify({ baseUrl, timeoutMs, pdfProbes, results, failures }, null, 2));
  console.log(`base_url=${baseUrl}`);
  console.log(`pdf_probes=${pdfProbes.length}`);
  console.log(`reader_attempts=${results.length}`);
  console.log(`successful_renders=${results.filter((result) => result.success).length}`);
  console.log(`pdf_render=${failures.length === 0 ? "PASS" : "FAIL"}`);
  console.log(`details=${outputPath}`);
  for (const failure of failures) console.error(`FAIL: ${failure}`);
} finally {
  await chrome.close();
}
