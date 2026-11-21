import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import {
  EXPECTED_STATIC_PAGES,
  EXPECTED_SUBJECTS,
  catalogRoutes,
  readerUrls,
  stableStringify,
  staticUserRoutes,
} from "./expected-inventory.mjs";

const ROOT = process.cwd();
const appDir = path.join(ROOT, "app");
const highSchoolDir = path.join(appDir, "high-school");
const failures = [];

function check(condition, message) {
  if (!condition) failures.push(message);
}

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), "utf8");
}

function exists(relativePath) {
  return fs.existsSync(path.join(ROOT, relativePath));
}

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(fullPath));
    else files.push(fullPath);
  }
  return files;
}

function sha256(value) {
  return createHash("sha256").update(value).digest("hex");
}

const allAppFiles = walk(appDir);
const allPageFiles = allAppFiles.filter((file) => path.basename(file) === "page.tsx");
const highSchoolPageFiles = allPageFiles.filter((file) => file.startsWith(highSchoolDir));
const readerRouteFiles = highSchoolPageFiles.filter((file) => file.includes(`${path.sep}reader${path.sep}`));

const expectedStaticFiles = EXPECTED_STATIC_PAGES.map((route) => `${route === "/" ? "app" : `app${route}`}/page.tsx`);
const expectedSubjectFiles = EXPECTED_SUBJECTS.map((subject) => `app/high-school/${subject.slug}/page.tsx`);
const expectedCatalogFiles = catalogRoutes()
  .filter((catalog) => catalog.level)
  .map((catalog) => `app${catalog.route}/page.tsx`);
const expectedReaderFiles = catalogRoutes().map(
  (catalog) => `app${catalog.route}/reader/[chapter]/page.tsx`,
);
const expectedSystemFiles = ["app/not-found.tsx", "app/icon.png", "app/apple-icon.png", "app/robots.ts"];

for (const file of [
  ...expectedStaticFiles,
  ...expectedSubjectFiles,
  ...expectedCatalogFiles,
  ...expectedReaderFiles,
  ...expectedSystemFiles,
]) {
  check(exists(file), `Missing expected route file: ${file}`);
}

check(exists("app/error.tsx"), "Missing app/error.tsx");
check(allPageFiles.length === 101, `Expected 101 page.tsx files, found ${allPageFiles.length}`);
check(highSchoolPageFiles.length === 96, `Expected 96 high-school page.tsx files, found ${highSchoolPageFiles.length}`);
check(readerRouteFiles.length === 41, `Expected 41 reader route files, found ${readerRouteFiles.length}`);
check(staticUserRoutes().length === 60, `Expected 60 static user routes, derived ${staticUserRoutes().length}`);
check(readerUrls().length === 636, `Expected 636 reader URLs, derived ${readerUrls().length}`);

const actualRouteFiles = allPageFiles.map((file) => {
  const relative = path.relative(appDir, file).split(path.sep).join("/");
  const route = relative.replace(/\/page\.tsx$/, "");
  return route === "page.tsx" ? "/" : `/${route}`;
});
const duplicateRoutes = [...new Set(actualRouteFiles.filter((route, index) => actualRouteFiles.indexOf(route) !== index))];
check(duplicateRoutes.length === 0, `Duplicate route file paths: ${duplicateRoutes.join(", ")}`);

const expectedRoutes = new Set([
  ...staticUserRoutes(),
  ...catalogRoutes().map((catalog) => `${catalog.route}/reader/[chapter]`),
  "/_not-found",
]);
const unexpectedRoutes = actualRouteFiles.filter((route) => !expectedRoutes.has(route));
check(unexpectedRoutes.length === 0, `Unexpected route files: ${unexpectedRoutes.join(", ")}`);

const robotsSource = read("app/robots.ts");
check(
  robotsSource.includes('userAgent: "*"') && robotsSource.includes('allow: "/"'),
  "robots.ts does not allow all crawlers",
);
check(!fs.existsSync("app/sitemap.ts"), "Unexpected sitemap.ts found");

const layoutSource = read("app/layout.tsx");
check(layoutSource.includes("export const metadata"), "Root metadata missing");
check(layoutSource.includes("export const viewport"), "Root viewport missing");
check(layoutSource.includes("createPageMetadata"), "Root metadata helper not used");
check(layoutSource.includes("getSiteUrl()"), "Root metadataBase not environment-gated");

const metadataFiles = allAppFiles.filter(
  (file) => file.endsWith(".ts") || file.endsWith(".tsx"),
).filter((file) => fs.readFileSync(file, "utf8").includes("export const metadata"));
check(metadataFiles.length === 102, `Expected 102 metadata exports, found ${metadataFiles.length}`);

const canonicalRouteInventory = {
  applicationRoutes: staticUserRoutes().sort(),
  systemRoutes: ["apple-icon.png", "icon.png", "_not-found"],
  dynamicReaderImplementations: catalogRoutes()
    .map((catalog) => `${catalog.route}/reader/[chapter]`)
    .sort(),
  parameterizedReaderUrls: readerUrls().map((item) => item.url).sort(),
};
const inventoryHash = sha256(stableStringify(canonicalRouteInventory));

console.log(`route_inventory_sha256=${inventoryHash}`);
console.log(`page_files=${allPageFiles.length}`);
console.log(`high_school_page_files=${highSchoolPageFiles.length}`);
console.log(`static_user_routes=${staticUserRoutes().length}`);
console.log(`static_build_entries_before_robots=65`);
console.log(`robots_routes=1`);
console.log(`dynamic_reader_implementations=${readerRouteFiles.length}`);
console.log(`parameterized_reader_urls=${readerUrls().length}`);
console.log(`metadata_exports=${metadataFiles.length}`);
console.log(`route_inventory=${failures.length === 0 ? "PASS" : "FAIL"}`);
for (const failure of failures) console.error(`FAIL: ${failure}`);
process.exitCode = failures.length === 0 ? 0 : 1;
