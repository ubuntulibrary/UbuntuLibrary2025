import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { catalogRoutes, stableStringify } from "./expected-inventory.mjs";

const ROOT = process.cwd();
const appDir = path.join(ROOT, "app");
const highSchoolDir = path.join(appDir, "high-school");
const failures = [];

function check(condition, message) {
  if (!condition) failures.push(message);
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

const allFiles = walk(appDir);
const chapterFiles = allFiles.filter((file) => path.basename(file) === "chapters.ts");
const readerPages = allFiles.filter((file) => file.endsWith(path.join("reader", "[chapter]", "page.tsx")));
const expectedCatalogs = catalogRoutes();
const expectedByRoute = new Map(expectedCatalogs.map((catalog) => [catalog.route, catalog]));
const graph = [];

for (const file of chapterFiles) {
  const key = path
    .relative(highSchoolDir, file)
    .split(path.sep)
    .join("/")
    .replace(/\/chapters\.ts$/, "")
    .replace(/chapters\.ts$/, "");
  const catalog = expectedByRoute.get(`/high-school/${key}`);
  check(Boolean(catalog), `Unexpected chapter file for reader graph: ${key}`);
  if (!catalog) continue;

  const source = fs.readFileSync(file, "utf8");
  const length = Number(source.match(/Array\.from\(\{\s*length:\s*(\d+)\s*\}/)?.[1]);
  const basePath = source.match(/export const \w+basePath\s*=\s*"([^"]+)"/)?.[1];
  check(length === catalog.chapterCount, `Reader graph count mismatch: ${key}`);
  check(basePath === `${catalog.route}/reader`, `Reader graph basePath mismatch: ${key}`);

  for (let chapter = 1; chapter <= length; chapter += 1) {
    graph.push({
      current: `${catalog.route}/reader/${chapter}`,
      previous: chapter > 1 ? `${catalog.route}/reader/${chapter - 1}` : null,
      next: chapter < length ? `${catalog.route}/reader/${chapter + 1}` : null,
    });
  }
}

check(chapterFiles.length === 41, `Expected 41 chapter files, found ${chapterFiles.length}`);
check(readerPages.length === 41, `Expected 41 reader pages, found ${readerPages.length}`);
check(graph.length === 636, `Expected 636 reader nodes, found ${graph.length}`);

for (const file of readerPages) {
  const route = `/${path
    .relative(appDir, file)
    .split(path.sep)
    .join("/")
    .replace(/\/reader\/\[chapter\]\/page\.tsx$/, "")}`;
  const catalog = expectedByRoute.get(route);
  check(Boolean(catalog), `Unexpected reader page: ${route}`);
  if (!catalog) continue;

  const normalized = fs.readFileSync(file, "utf8").replace(/\s+/g, " ");
  const prefix = normalized.match(/import \{ (\w+)chapters, \w+basePath \}/)?.[1];
  check(Boolean(prefix), `Reader graph import missing: ${route}`);
  check(normalized.includes("chapterNumber > 1"), `Previous boundary missing: ${route}`);
  check(normalized.includes(`chapterNumber < ${prefix}chapters.length`), `Next boundary missing: ${route}`);
  check(normalized.includes("prevChapter={prevChapter}"), `Previous prop missing: ${route}`);
  check(normalized.includes("nextChapter={nextChapter}"), `Next prop missing: ${route}`);
}

const firstNodes = graph.filter((node) => node.previous === null).length;
const lastNodes = graph.filter((node) => node.next === null).length;
const previousLinks = graph.filter((node) => node.previous).length;
const nextLinks = graph.filter((node) => node.next).length;
const graphHash = sha256(stableStringify(graph.sort((a, b) => a.current.localeCompare(b.current))));

check(firstNodes === 41, `Expected 41 first chapters, found ${firstNodes}`);
check(lastNodes === 41, `Expected 41 last chapters, found ${lastNodes}`);
check(previousLinks === 595, `Expected 595 previous links, found ${previousLinks}`);
check(nextLinks === 595, `Expected 595 next links, found ${nextLinks}`);

console.log(`reader_navigation_graph_sha256=${graphHash}`);
console.log(`reader_nodes=${graph.length}`);
console.log(`first_nodes=${firstNodes}`);
console.log(`last_nodes=${lastNodes}`);
console.log(`previous_links=${previousLinks}`);
console.log(`next_links=${nextLinks}`);
console.log(`reader_navigation=${failures.length === 0 ? "PASS" : "FAIL"}`);
for (const failure of failures) console.error(`FAIL: ${failure}`);
process.exitCode = failures.length === 0 ? 0 : 1;
