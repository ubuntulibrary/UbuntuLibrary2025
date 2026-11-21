"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
import { ArrowLeft, Home } from "lucide-react";
import { APP_NAME } from "../navigation";

export function Breadcrumb() {
  const pathname = usePathname() ?? "";

  let parts = pathname.split("/").filter((part) => part.trim() !== "");

  const readerIndex = parts.indexOf("reader");
  if (readerIndex !== -1) {
    parts = parts.slice(0, readerIndex);
  }

  const crumbs = parts.map((part, index) => ({
    label: formatLabel(part),
    href: "/" + parts.slice(0, index + 1).join("/"),
  }));

  const current = crumbs[crumbs.length - 1];
  const previous = crumbs[crumbs.length - 2];
  const backHref = previous?.href ?? "/";

  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className="hidden min-w-0 items-center gap-2 type-nav text-ink-secondary md:flex">
        <li className="shrink-0">
          <Link
            href="/"
            className="flex items-center gap-1.5 font-semibold text-ink transition-colors duration-fast hover:text-primary"
          >
            <Home className="size-4" aria-hidden="true" />
            {APP_NAME}
          </Link>
        </li>
        {crumbs.map((crumb, index) => (
          <Fragment key={crumb.href}>
            <li aria-hidden="true" className="text-ink-muted">
              /
            </li>
            <li className="min-w-0 truncate">
              {index === crumbs.length - 1 ? (
                <span aria-current="page" className="font-semibold text-ink">
                  {crumb.label}
                </span>
              ) : (
                <Link
                  href={crumb.href}
                  className="transition-colors duration-fast hover:text-primary"
                >
                  {crumb.label}
                </Link>
              )}
            </li>
          </Fragment>
        ))}
      </ol>

      <ol className="flex min-w-0 items-center gap-2 type-nav text-ink-secondary md:hidden">
        <li className="shrink-0">
          <Link
            href={backHref}
            className="flex items-center gap-1.5 rounded-control px-2 py-1 font-semibold text-ink transition-colors duration-fast hover:text-primary"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back
          </Link>
        </li>
        <li aria-hidden="true" className="text-ink-muted">
          /
        </li>
        <li className="min-w-0 truncate">
          <span aria-current="page" className="font-semibold text-ink">
            {current?.label ?? APP_NAME}
          </span>
        </li>
      </ol>
    </nav>
  );
}

function formatLabel(part: string) {
  if (/^sss-\d+$/i.test(part)) {
    return part.replace(/^sss/i, "SSS").replace("-", " ").trim();
  }

  return part
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}
