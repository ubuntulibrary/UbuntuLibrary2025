import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import {
  APP_NAME,
  EXPECTED_PDF_HOST,
  EXPECTED_PDF_WORKER,
  EXPECTED_SUBJECTS,
  catalogRoutes,
  stableStringify,
} from "./expected-inventory.mjs";

const ROOT = process.cwd();
const appDir = path.join(ROOT, "app");
const highSchoolDir = path.join(appDir, "high-school");
const failures = [];
const notes = [];

function check(condition, message) {
  if (!condition) failures.push(message);
}

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), "utf8");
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

function unwrapDescription(value) {
  return value.replace(/\s+/g, " ").trim();
}

const subjectsSource = read("app/components/high-school/subjects.ts");
const subjectsListSource = subjectsSource.slice(subjectsSource.indexOf("highSchoolSubjects"));
const subjectRegex =
  /\{\s*slug:\s*"([^"]+)"[\s\S]*?name:\s*"([^"]+)"[\s\S]*?description:\s*(?:\n\s*)?"([^"]+)"[\s\S]*?structure:\s*"(levels|direct)"/g;
const parsedSubjects = [...subjectsListSource.matchAll(subjectRegex)].map((match) => ({
  slug: match[1],
  name: match[2],
  description: unwrapDescription(match[3]),
  structure: match[4],
}));

check(parsedSubjects.length === 15, `Expected 15 subjects, found ${parsedSubjects.length}`);
check(
  subjectsSource.includes("export const HIGH_SCHOOL_CATALOG_COUNT = 41"),
  "Missing HIGH_SCHOOL_CATALOG_COUNT = 41",
);
check(
  subjectsSource.includes("export const HIGH_SCHOOL_CHAPTER_COUNT = 636"),
  "Missing HIGH_SCHOOL_CHAPTER_COUNT = 636",
);

const expectedBySlug = new Map(EXPECTED_SUBJECTS.map((subject) => [subject.slug, subject]));
const parsedBySlug = new Map(parsedSubjects.map((subject) => [subject.slug, subject]));

for (const expected of EXPECTED_SUBJECTS) {
  const parsed = parsedBySlug.get(expected.slug);
  check(Boolean(parsed), `Missing subject ${expected.slug}`);
  if (!parsed) continue;
  check(parsed.name === expected.name, `Subject name mismatch: ${expected.slug} is ${parsed.name}`);
  check(parsed.structure === expected.structure, `Subject structure mismatch: ${expected.slug}`);
  check(parsed.description.length > 30, `Subject description too short: ${expected.slug}`);
  check(!/ubuntu/i.test(parsed.description), `Legacy branding in subject description: ${expected.slug}`);
}

check(parsedBySlug.size === expectedBySlug.size, "Subject slug set changed");

const allFiles = walk(appDir);
const chapterFiles = allFiles.filter((file) => path.basename(file) === "chapters.ts");
const readerPages = allFiles.filter(
  (file) => file.endsWith(path.join("reader", "[chapter]", "page.tsx")),
);
const catalogPages = allFiles.filter(
  (file) =>
    path.extname(file) === ".tsx" &&
    file.startsWith(highSchoolDir) &&
    !file.includes(`${path.sep}reader${path.sep}`) &&
    path.basename(file) === "page.tsx",
);

check(chapterFiles.length === 41, `Expected 41 chapters.ts files, found ${chapterFiles.length}`);
check(readerPages.length === 41, `Expected 41 reader pages, found ${readerPages.length}`);
check(catalogPages.length === 55, `Expected 55 high-school page files, found ${catalogPages.length}`);

const expectedCatalogs = catalogRoutes();
const expectedCatalogByRoute = new Map(expectedCatalogs.map((catalog) => [catalog.route, catalog]));
const parsedCatalogData = [];

for (const file of chapterFiles) {
  const relative = path.relative(highSchoolDir, file).split(path.sep).join("/");
  const key = relative.replace(/\/chapters\.ts$/, "").replace(/chapters\.ts$/, "");
  const catalog = expectedCatalogByRoute.get(`/high-school/${key}`);
  check(Boolean(catalog), `Unexpected chapter file: ${key}`);
  if (!catalog) continue;

  const source = fs.readFileSync(file, "utf8");
  const lengthMatch = source.match(/Array\.from\(\{\s*length:\s*(\d+)\s*\}/);
  const titleMatch = source.match(/title:\s*`([^`]+)`/);
  const fileMatch = source.match(/file:\s*`([^`]+)`/);
  const basePathMatch = source.match(/export const \w+basePath\s*=\s*"([^"]+)"/);
  const chaptersExport = source.match(/export const (\w+chapters)\s*=\s*Array\.from/);
  const basePathExport = source.match(/export const (\w+basePath)\s*=/);

  check(Boolean(lengthMatch), `Missing chapter length: ${key}`);
  check(Boolean(titleMatch), `Missing title template: ${key}`);
  check(Boolean(fileMatch), `Missing file template: ${key}`);
  check(Boolean(basePathMatch), `Missing basePath: ${key}`);
  if (!lengthMatch || !titleMatch || !fileMatch || !basePathMatch) continue;

  const chapterCount = Number(lengthMatch[1]);
  check(chapterCount === catalog.chapterCount, `Chapter count mismatch: ${key} has ${chapterCount}`);
  check(
    basePathMatch[1] === `${catalog.route}/reader`,
    `basePath mismatch: ${key} has ${basePathMatch[1]}`,
  );

  const levelNumber = catalog.level ? Number(catalog.level.slice(-1)) : null;
  const expectedTitle = catalog.level
    ? `${catalog.subject.name} for SSS ${levelNumber} — Chapter \${chapter}`
    : `${catalog.subject.name} — Chapter \${chapter}`;
  const encoded = !["civic-education", "further-mathematics"].includes(catalog.subject.slug);
  const levelPath = levelNumber ? `/SSS%20${levelNumber}` : "";
  const chapterFile = encoded ? "Chapter%20${chapter}.pdf" : "Chapter ${chapter}.pdf";
  const expectedFile = `\${HIGH_SCHOOL_BASE_URL}/${catalog.subject.folder}${levelPath}/${chapterFile}`;

  check(titleMatch[1] === expectedTitle, `Title template mismatch: ${key}`);
  check(fileMatch[1] === expectedFile, `PDF template mismatch: ${key}`);
  check(fileMatch[1].startsWith("${HIGH_SCHOOL_BASE_URL}/"), `PDF host not centralized: ${key}`);
  check(
    chaptersExport && basePathExport && chaptersExport[1].replace(/chapters$/, "") === basePathExport[1].replace(/basePath$/, ""),
    `Chapter/basePath export prefix mismatch: ${key}`,
  );

  parsedCatalogData.push({
    route: catalog.route,
    subject: catalog.subject.slug,
    level: catalog.level,
    chapterCount,
    titleTemplate: titleMatch[1],
    fileTemplate: fileMatch[1],
    basePath: basePathMatch[1],
  });
}

check(
  parsedCatalogData.length === 41,
  `Expected 41 parsed catalogs, found ${parsedCatalogData.length}`,
);
check(
  parsedCatalogData.reduce((sum, catalog) => sum + catalog.chapterCount, 0) === 636,
  "Chapter total is not 636",
);

const expectedSubjectRoutes = new Set(EXPECTED_SUBJECTS.map((subject) => `/high-school/${subject.slug}`));
const catalogPageSet = new Set(catalogPages.map((file) => `/${path.relative(appDir, file).split(path.sep).join("/").replace(/\/page\.tsx$/, "")}`));

for (const file of catalogPages) {
  const relative = path.relative(appDir, file).split(path.sep).join("/");
  const route = `/${relative.replace(/\/page\.tsx$/, "")}`;
  const catalog = expectedCatalogByRoute.get(route);
  if (!catalog) {
    check(expectedSubjectRoutes.has(route) || route === "/high-school", `Unexpected page in high-school tree: ${route}`);
    continue;
  }

  const source = fs.readFileSync(file, "utf8");
  const subjectMatch = source.match(/subject="([^"]+)"/);
  const descriptionMatch = source.match(/description="([^"]+)"/);
  const chaptersMatch = source.match(/chapters=\{(\w+)chapters\}/);
  const basePathMatch = source.match(/basePath=\{(\w+)basePath\}/);
  const parsedSubject = parsedBySlug.get(catalog.subject.slug);

  check(subjectMatch?.[1] === catalog.subject.name, `Catalog subject mismatch: ${route}`);
  check(
    descriptionMatch?.[1] === parsedSubject?.description,
    `Catalog description mismatch: ${route}`,
  );
  check(Boolean(chaptersMatch), `Catalog chapters prop missing: ${route}`);
  check(Boolean(basePathMatch), `Catalog basePath prop missing: ${route}`);
  check(
    chaptersMatch && basePathMatch && chaptersMatch[1] === basePathMatch[1],
    `Catalog chapters/basePath prefix mismatch: ${route}`,
  );
  check(source.includes("createCatalogMetadata"), `Catalog metadata missing: ${route}`);
}

for (const catalog of expectedCatalogs) {
  check(catalogPageSet.has(catalog.route), `Missing catalog page: ${catalog.route}`);
}

const normalizedReaderLogic = [];

for (const file of readerPages) {
  const relative = path.relative(appDir, file).split(path.sep).join("/");
  const route = `/${relative.replace(/\/reader\/\[chapter\]\/page\.tsx$/, "")}`;
  const catalog = expectedCatalogByRoute.get(route);
  check(Boolean(catalog), `Unexpected reader page: ${route}`);
  if (!catalog) continue;

  const source = fs.readFileSync(file, "utf8");
  const normalized = source.replace(/\s+/g, " ").trim();
  const prefixMatch = normalized.match(/import \{ (\w+)chapters, (\w+)basePath \} from "\.\.\/\.\.\/chapters";/);
  const prefix = prefixMatch?.[1];
  const basePrefix = prefixMatch?.[2];

  check(normalized.includes('"use client";'), `Reader page not client component: ${route}`);
  check(normalized.includes('from "next/navigation"'), `useParams import missing: ${route}`);
  check(normalized.includes("dynamic("), `dynamic ReaderClient missing: ${route}`);
  check(normalized.includes("ssr: false"), `ReaderClient ssr:false missing: ${route}`);
  check(Boolean(prefixMatch), `Chapter import missing: ${route}`);
  check(prefix === basePrefix, `Chapter/basePath import prefix mismatch: ${route}`);
  check(
    normalized.includes(`const current = ${prefix}chapters[chapterNumber - 1];`),
    `Current chapter lookup changed: ${route}`,
  );
  check(
    normalized.includes(`chapterNumber < ${prefix}chapters.length`),
    `Next boundary changed: ${route}`,
  );
  check(
    normalized.includes(`\${${basePrefix}basePath}/\${chapterNumber - 1}`),
    `Previous URL logic changed: ${route}`,
  );
  check(
    normalized.includes(`\${${basePrefix}basePath}/\${chapterNumber + 1}`),
    `Next URL logic changed: ${route}`,
  );
  check(normalized.includes("title=\"Chapter not found\""), `ErrorState title missing: ${route}`);
  check(
    normalized.includes(`const catalogHref = ${basePrefix}basePath.replace(/\\/reader\\/?$/, "");`) &&
      normalized.includes("homeHref={catalogHref}"),
    `ErrorState catalogHref missing: ${route}`,
  );
  check(normalized.includes("headingLevel={1}"), `ErrorState heading level missing: ${route}`);
  check(normalized.includes("file={current.file}"), `Reader file prop missing: ${route}`);
  check(normalized.includes("title={current.title}"), `Reader title prop missing: ${route}`);
  check(normalized.includes("chapterNumber={chapterNumber}"), `Reader chapterNumber prop missing: ${route}`);
  check(normalized.includes("prevChapter={prevChapter}"), `Reader prevChapter prop missing: ${route}`);
  check(normalized.includes("nextChapter={nextChapter}"), `Reader nextChapter prop missing: ${route}`);
  check(!/Invalid chapter/i.test(source), `Legacy invalid chapter copy remains: ${route}`);

  normalizedReaderLogic.push({
    route,
    prefix,
    basePrefix,
    usesCurrent: true,
    usesPrevNext: true,
    previousTemplate: `\${${basePrefix}basePath}/\${chapterNumber - 1}`,
    nextTemplate: `\${${basePrefix}basePath}/\${chapterNumber + 1}`,
  });
}

const utilsSource = read("app/high-school/utils.ts");
const readerClientSource = read("app/components/common/ReaderClient.tsx");
check(utilsSource.includes(`"${EXPECTED_PDF_HOST}"`), "PDF host changed");
check(readerClientSource.includes("https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js"), "PDF worker changed");

const canonicalContent = parsedCatalogData.sort((a, b) => a.route.localeCompare(b.route));
const catalogHash = sha256(stableStringify(canonicalContent));
const readerLogicHash = sha256(stableStringify(normalizedReaderLogic.sort((a, b) => a.route.localeCompare(b.route))));
const subjectHash = sha256(stableStringify(parsedSubjects.sort((a, b) => a.slug.localeCompare(b.slug))));

console.log(`content_integrity_subjects_sha256=${subjectHash}`);
console.log(`content_integrity_chapters_sha256=${catalogHash}`);
console.log(`content_integrity_reader_logic_sha256=${readerLogicHash}`);
console.log(`subjects=${parsedSubjects.length}`);
console.log(`catalogs=${parsedCatalogData.length}`);
console.log(`chapters=${parsedCatalogData.reduce((sum, catalog) => sum + catalog.chapterCount, 0)}`);
console.log(`reader_pages=${readerPages.length}`);
console.log(`pdf_host=${EXPECTED_PDF_HOST}`);
console.log(`pdf_worker=${EXPECTED_PDF_WORKER}`);
console.log(`app_name=${APP_NAME}`);
for (const note of notes) console.log(`note=${note}`);
for (const failure of failures) console.error(`FAIL: ${failure}`);
console.log(`content_integrity=${failures.length === 0 ? "PASS" : "FAIL"}`);
process.exitCode = failures.length === 0 ? 0 : 1;
