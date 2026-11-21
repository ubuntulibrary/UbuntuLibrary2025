import { APP_NAME } from "./expected-inventory.mjs";

const baseUrl = (process.argv[2] || "http://127.0.0.1:3000").replace(/\/$/, "");
const canonicalOrigin = process.argv[3] ? process.argv[3].replace(/\/$/, "") : null;
const routes = [
  { path: "/", title: APP_NAME },
  { path: "/high-school", title: `High School Books | ${APP_NAME}` },
  { path: "/high-school/history", title: `History | ${APP_NAME}` },
  { path: "/high-school/history/sss-1", title: `History SSS 1 | ${APP_NAME}` },
  { path: "/high-school/history/sss-1/reader/1", title: `History SSS 1 Reader | ${APP_NAME}` },
  { path: "/philosophy", title: `Philosophy | ${APP_NAME}` },
  { path: "/definitely-missing-route", title: `Page not found | ${APP_NAME}`, noindex: true },
];

const failures = [];

function check(condition, message) {
  if (!condition) failures.push(message);
}

function meta(body, attribute, value) {
  const pattern = new RegExp(`<meta[^>]+${attribute}="${value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"[^>]+>`, "i");
  return body.match(pattern)?.[0] || "";
}

for (const route of routes) {
  const response = await fetch(`${baseUrl}${route.path}`, {
    redirect: "manual",
    signal: AbortSignal.timeout(20000),
  });
  const body = await response.text();
  const title = body.match(/<title>([^<]*)<\/title>/)?.[1] || "";
  const canonical = body.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i)?.[1] || "";
  const ogImage = meta(body, "property", "og:image");
  const twitterImage = meta(body, "name", "twitter:image");
  const robots = meta(body, "name", "robots");

  check(response.status === (route.noindex ? 404 : 200), `${route.path}: unexpected HTTP ${response.status}`);
  check(title === route.title, `${route.path}: expected title ${route.title}, got ${title}`);
  check((title.match(new RegExp(APP_NAME.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) || []).length <= 1, `${route.path}: duplicated app name in title`);
  check(body.includes('<meta name="description"'), `${route.path}: missing description`);
  check(meta(body, "property", "og:type").includes("website"), `${route.path}: missing og:type`);
  check(meta(body, "name", "twitter:card").includes("summary_large_image"), `${route.path}: missing twitter card`);
  check(body.includes('rel="icon"'), `${route.path}: missing favicon link`);
  check(body.includes('rel="apple-touch-icon"'), `${route.path}: missing apple icon link`);

  if (canonicalOrigin) {
    const canonicalPath = route.noindex
      ? "/"
      : route.path.replace(/\/reader\/\d+$/, "/reader");
    const expectedCanonical = `${canonicalOrigin}${canonicalPath === "/" ? "" : canonicalPath}`;
    check(canonical === expectedCanonical, `${route.path}: expected canonical ${expectedCanonical}, got ${canonical}`);
    check(ogImage.includes(`${canonicalOrigin}/images/og-image.png`), `${route.path}: og:image not absolute`);
    check(twitterImage.includes(`${canonicalOrigin}/images/og-image.png`), `${route.path}: twitter:image not absolute`);
  } else {
    check(!canonical, `${route.path}: unexpected canonical ${canonical}`);
    check(!ogImage, `${route.path}: unexpected og:image without configured origin`);
    check(!twitterImage, `${route.path}: unexpected twitter:image without configured origin`);
  }

  if (route.noindex) {
    check(robots.includes("noindex"), `${route.path}: 404 not marked noindex`);
  } else {
    check(!robots.includes("noindex"), `${route.path}: unexpectedly noindex`);
  }
}

console.log(`base_url=${baseUrl}`);
console.log(`canonical_origin=${canonicalOrigin || "unset"}`);
console.log(`metadata_samples=${routes.length}`);
console.log(`metadata_smoke=${failures.length === 0 ? "PASS" : "FAIL"}`);
for (const failure of failures) console.error(`FAIL: ${failure}`);
process.exitCode = failures.length === 0 ? 0 : 1;
