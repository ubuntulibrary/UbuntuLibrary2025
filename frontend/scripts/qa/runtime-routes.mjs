import fs from "node:fs";
import path from "node:path";
import { APP_NAME, catalogRoutes, readerUrls, staticUserRoutes } from "./expected-inventory.mjs";

const baseUrl = (process.argv[2] || "http://127.0.0.1:3000").replace(/\/$/, "");
const outputPath = process.argv[3] || "/tmp/opencode/phase-10-runtime-routes.json";
const failures = [];
const results = [];

function check(condition, message) {
  if (!condition) failures.push(message);
}

function titleForRoute(route, catalog = null) {
  if (route === "/") return APP_NAME;
  if (catalog?.kind === "reader") {
    const levelName = catalog.level ? ` SSS ${Number(catalog.level.slice(-1))}` : "";
    return `${catalog.subject.name}${levelName} Reader | ${APP_NAME}`;
  }
  if (catalog?.kind === "catalog") {
    const levelName = catalog.level ? ` SSS ${Number(catalog.level.slice(-1))}` : "";
    return `${catalog.subject.name}${levelName} | ${APP_NAME}`;
  }
  if (catalog?.kind === "subject") return `${catalog.subject.name} | ${APP_NAME}`;
  if (route === "/_not-found") return `Page not found | ${APP_NAME}`;
  return null;
}

function catalogForRoute(route) {
  for (const catalog of catalogRoutes()) {
    if (catalog.route === route) return { ...catalog, kind: catalog.level ? "catalog" : "subject" };
  }
  return null;
}

async function fetchRoute(url, expectedStatus, expectedTitle, label) {
  const response = await fetch(url, {
    redirect: "manual",
    signal: AbortSignal.timeout(20000),
  });
  const body = await response.text();
  const titleMatch = body.match(/<title>([^<]*)<\/title>/);
  const title = titleMatch?.[1] || "";
  const result = {
    label,
    url,
    status: response.status,
    contentType: response.headers.get("content-type") || "",
    title,
    expectedStatus,
    expectedTitle,
  };
  results.push(result);
  check(response.status === expectedStatus, `${label}: expected HTTP ${expectedStatus}, got ${response.status}`);
  if (expectedTitle && response.status === expectedStatus) {
    check(title === expectedTitle, `${label}: expected title ${expectedTitle}, got ${title}`);
  }
  if (expectedStatus === 200 && label !== "robots.txt") {
    check(result.contentType.includes("text/html"), `${label}: expected HTML response`);
    check(body.includes('<meta name="description"'), `${label}: missing description meta`);
    check((title.match(new RegExp(APP_NAME.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) || []).length <= 1, `${label}: duplicated app name in title`);
  }
  return body;
}

async function mapWithConcurrency(items, limit, worker) {
  let index = 0;
  async function runner() {
    while (index < items.length) {
      const current = index;
      index += 1;
      await worker(items[current], current);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, runner));
}

const staticRoutes = staticUserRoutes().sort();
await mapWithConcurrency(staticRoutes, 12, async (route, index) => {
  await fetchRoute(`${baseUrl}${route}`, 200, titleForRoute(route, catalogForRoute(route)), `static:${route}:${index}`);
});

const readerItems = readerUrls();
await mapWithConcurrency(readerItems, 16, async (item, index) => {
  await fetchRoute(
    `${baseUrl}${item.url}`,
    200,
    titleForRoute(item.url, { ...item.catalog, kind: "reader" }),
    `reader:${item.url}:${index}`,
  );
  if (index > 0 && index % 200 === 0) console.log(`checked_readers=${index}`);
});

const robotsBody = await fetchRoute(`${baseUrl}/robots.txt`, 200, null, "robots.txt");
check(/user-agent:\s*\*/i.test(robotsBody), "robots.txt missing User-agent");
check(robotsBody.includes("Allow: /"), "robots.txt missing Allow");

await fetchRoute(`${baseUrl}/definitely-missing-route`, 404, `Page not found | ${APP_NAME}`, "missing-route");

for (const suffix of ["0", "-1", "999", "abc"]) {
  await fetchRoute(
    `${baseUrl}/high-school/history/sss-1/reader/${suffix}`,
    200,
    `History SSS 1 Reader | ${APP_NAME}`,
    `invalid-chapter:${suffix}`,
  );
}

const statusCounts = results.reduce((accumulator, result) => {
  accumulator[result.status] = (accumulator[result.status] || 0) + 1;
  return accumulator;
}, {});

const summary = {
  baseUrl,
  checkedUrls: results.length,
  staticRoutes: staticRoutes.length,
  readerUrls: readerItems.length,
  statusCounts,
  failures,
  results,
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(summary, null, 2));

console.log(`base_url=${baseUrl}`);
console.log(`checked_urls=${results.length}`);
console.log(`static_routes=${staticRoutes.length}`);
console.log(`reader_urls=${readerItems.length}`);
console.log(`status_counts=${JSON.stringify(statusCounts)}`);
console.log(`runtime_routes=${failures.length === 0 ? "PASS" : "FAIL"}`);
console.log(`details=${outputPath}`);
for (const failure of failures) console.error(`FAIL: ${failure}`);
process.exitCode = failures.length === 0 ? 0 : 1;
