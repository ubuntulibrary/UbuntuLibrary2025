import { normalizeRoute, readerUrls, staticUserRoutes } from "./expected-inventory.mjs";

const baseUrl = (process.argv[2] || "http://127.0.0.1:3000").replace(/\/$/, "");
const routes = staticUserRoutes();
const expectedRoutes = new Set([...routes, ...readerUrls().map((item) => item.url)]);
const failures = [];
const seenLinks = new Map();

function check(condition, message) {
  if (!condition) failures.push(message);
}

async function mapWithConcurrency(items, limit, worker) {
  let index = 0;
  async function runner() {
    while (index < items.length) {
      const current = index;
      index += 1;
      await worker(items[current]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, runner));
}

await mapWithConcurrency(routes, 12, async (route) => {
  const response = await fetch(`${baseUrl}${route}`, {
    redirect: "manual",
    signal: AbortSignal.timeout(20000),
  });
  check(response.status === 200, `link-audit ${route}: HTTP ${response.status}`);
  const body = await response.text();
  const hrefs = [...body.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);

  for (const href of hrefs) {
    if (!href.startsWith("/") || href.startsWith("/_next") || href.startsWith("/images")) continue;
    const normalized = normalizeRoute(href);
    if (["/favicon.ico", "/icon.png", "/apple-icon.png"].includes(normalized)) continue;
    if (!expectedRoutes.has(normalized)) {
      failures.push(`link-audit ${route}: broken internal link ${href}`);
    }
    if (!seenLinks.has(normalized)) seenLinks.set(normalized, new Set());
    seenLinks.get(normalized).add(route);
  }
});

const requiredLinks = ["/", "/high-school", "/philosophy", "/politics", "/novels", "/languages"];
for (const required of requiredLinks) {
  check(seenLinks.has(required), `required navigation link missing from crawled HTML: ${required}`);
}

console.log(`base_url=${baseUrl}`);
console.log(`crawled_pages=${routes.length}`);
console.log(`internal_links_seen=${seenLinks.size}`);
console.log(`required_links=${requiredLinks.length}`);
console.log(`link_audit=${failures.length === 0 ? "PASS" : "FAIL"}`);
for (const failure of failures) console.error(`FAIL: ${failure}`);
process.exitCode = failures.length === 0 ? 0 : 1;
