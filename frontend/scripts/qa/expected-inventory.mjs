export const APP_NAME = "Pan-African Library";

export const EXPECTED_SUBJECTS = [
  { slug: "history", name: "History", structure: "levels", folder: "History", levels: [15, 16, 20] },
  { slug: "agricultural-science", name: "Agricultural Science", structure: "levels", folder: "Agricultural-Science", levels: [17, 21, 11] },
  { slug: "biology", name: "Biology", structure: "levels", folder: "Biology", levels: [10, 13, 10] },
  { slug: "chemistry", name: "Chemistry", structure: "levels", folder: "Chemistry", levels: [10, 14, 7] },
  { slug: "physics", name: "Physics", structure: "levels", folder: "Physics", levels: [14, 16, 12] },
  { slug: "mathematics", name: "Mathematics", structure: "levels", folder: "Mathematics", levels: [19, 19, 13] },
  { slug: "english", name: "English", structure: "levels", folder: "English", levels: [30, 27, 23] },
  { slug: "economics", name: "Economics", structure: "levels", folder: "Economics", levels: [17, 16, 19] },
  { slug: "commerce", name: "Commerce", structure: "levels", folder: "Commerce", levels: [24, 22, 16] },
  { slug: "accounting", name: "Accounting", structure: "levels", folder: "Accounting", levels: [14, 25, 9] },
  { slug: "government", name: "Government", structure: "levels", folder: "Government", levels: [10, 12, 9] },
  { slug: "geography", name: "Geography", structure: "levels", folder: "Geography", levels: [19, 25, 14] },
  { slug: "english-literature", name: "English Literature", structure: "levels", folder: "English-Literature", levels: [9, 9, 8] },
  { slug: "civic-education", name: "Civic Education", structure: "direct", folder: "Civic-Education", levels: [10] },
  { slug: "further-mathematics", name: "Further Mathematics", structure: "direct", folder: "Further-Mathematics", levels: [12] },
];

export const EXPECTED_LEVELS = ["sss-1", "sss-2", "sss-3"];

export const EXPECTED_STATIC_PAGES = ["/", "/high-school", "/philosophy", "/politics", "/novels", "/languages"];

export const EXPECTED_SYSTEM_ROUTES = ["/_not-found", "/apple-icon.png", "/icon.png"];

export const EXPECTED_PDF_HOST = "https://high-school-books.vercel.app";

export const EXPECTED_PDF_WORKER = "https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js";

export function catalogRoutes() {
  const routes = [];
  for (const subject of EXPECTED_SUBJECTS) {
    if (subject.structure === "direct") {
      routes.push({ subject, level: null, route: `/high-school/${subject.slug}`, chapterCount: subject.levels[0] });
      continue;
    }
    EXPECTED_LEVELS.forEach((level, index) => {
      routes.push({
        subject,
        level,
        route: `/high-school/${subject.slug}/${level}`,
        chapterCount: subject.levels[index],
      });
    });
  }
  return routes;
}

export function readerUrls() {
  const urls = [];
  for (const catalog of catalogRoutes()) {
    for (let chapter = 1; chapter <= catalog.chapterCount; chapter += 1) {
      urls.push({
        url: `${catalog.route}/reader/${chapter}`,
        catalog,
        chapter,
      });
    }
  }
  return urls;
}

export function staticUserRoutes() {
  const routes = [...EXPECTED_STATIC_PAGES];
  for (const subject of EXPECTED_SUBJECTS) routes.push(`/high-school/${subject.slug}`);
  for (const catalog of catalogRoutes()) {
    if (catalog.level) routes.push(catalog.route);
  }
  return [...new Set(routes)];
}

export function applicationRouteCount() {
  return staticUserRoutes().length + EXPECTED_SYSTEM_ROUTES.length;
}

export function stableStringify(value) {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.keys(value)
      .sort()
      .map((key) => `${JSON.stringify(key)}:${stableStringify(value[key])}`)
      .join(",")}}`;
  }
  return JSON.stringify(value);
}

export function normalizeRoute(route) {
  if (!route) return "";
  const withoutOrigin = route.replace(/^https?:\/\/[^/]+/, "");
  const [path] = withoutOrigin.split(/[?#]/);
  if (!path.startsWith("/")) return path;
  const normalized = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return normalized || "/";
}
