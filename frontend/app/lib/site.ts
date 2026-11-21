const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "0.0.0.0", "::1"]);

export function getSiteUrl(): string | null {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!configured) {
    return null;
  }

  try {
    const url = new URL(configured);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return null;
    }

    if (LOCAL_HOSTS.has(url.hostname)) {
      return null;
    }

    return url.origin;
  } catch {
    return null;
  }
}

export function getCanonicalUrl(path = "/"): string | null {
  const origin = getSiteUrl();

  if (!origin) {
    return null;
  }

  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+/, "")}`;
  return `${origin}${normalizedPath}`;
}
