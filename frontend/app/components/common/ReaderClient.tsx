"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { Viewer, Worker, type LoadError } from "@react-pdf-viewer/core";
import "@react-pdf-viewer/core/lib/styles/index.css";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { APP_NAME } from "../navigation";
import { BrandLogo, Button, ErrorState } from "../ui";

interface ReaderClientProps {
  file: string;
  title?: string;
  chapterNumber?: number;
  prevChapter?: string | null;
  nextChapter?: string | null;
}

export default function ReaderClient({
  file,
  title,
  chapterNumber,
  prevChapter,
  nextChapter,
}: ReaderClientProps) {
  const pathname = usePathname() ?? "";
  const [viewerKey, setViewerKey] = useState(0);

  const handleRetry = useCallback(() => {
    setViewerKey((current) => current + 1);
  }, []);

  const catalogHref = pathname.replace(/\/reader(?:\/.*)?$/, "") || "/high-school";
  const catalogParts = catalogHref.split("/").filter(Boolean).filter((part) => part !== "high-school");
  const subjectLabel = formatLabel(catalogParts[0] ?? "high school");
  const levelLabel = catalogParts[1] ? formatLabel(catalogParts[1]) : null;
  const contextLabel = levelLabel ? `${subjectLabel} · ${levelLabel}` : subjectLabel;

  const routeChapterNumber = Number(pathname.split("/").filter(Boolean).pop());
  const resolvedChapterNumber =
    typeof chapterNumber === "number" && Number.isFinite(chapterNumber)
      ? chapterNumber
      : Number.isFinite(routeChapterNumber)
        ? routeChapterNumber
        : null;

  const displayTitle = title?.trim() || getFileTitle(file) || "PDF document";
  const chapterLabel =
    resolvedChapterNumber !== null ? `Chapter ${resolvedChapterNumber}` : "PDF reader";

  if (!file) {
    return (
      <div className="flex h-dvh items-center justify-center bg-page p-6">
        <ErrorState
          title="No book selected"
          description="Choose a chapter from the catalog to open its PDF document."
          homeHref="/high-school"
          className="w-full max-w-lg"
        />
      </div>
    );
  }

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-page text-ink">
      <header className="sticky top-0 z-20 shrink-0 border-b border-line bg-card/95 shadow-card backdrop-blur">
        <div className="mx-auto flex w-full max-w-[var(--layout-wide)] items-center gap-3 px-4 py-2 md:px-6">
          <Link
            href="/"
            aria-label={`${APP_NAME} home`}
            className="flex min-h-11 shrink-0 items-center rounded-control text-ink transition-colors duration-fast hover:text-primary"
          >
            <BrandLogo size={32} className="shrink-0" priority />
          </Link>

          <div className="min-w-0 flex-1">
            <div className="flex min-w-0 items-center gap-2">
              <span className="inline-flex min-h-6 shrink-0 items-center gap-1.5 rounded-full border border-line bg-gold-surface px-2 py-0.5 type-caption font-semibold text-gold-text">
                <BookOpen className="size-3.5" aria-hidden="true" />
                {chapterLabel}
              </span>
              <span className="hidden min-w-0 truncate type-caption text-ink-secondary sm:inline">
                {contextLabel}
              </span>
            </div>
            <h1 className="mt-0.5 truncate type-card text-ink" title={displayTitle}>
              {displayTitle}
            </h1>
          </div>

          <nav aria-label="Chapter navigation" className="flex shrink-0 items-center gap-2">
            {prevChapter ? (
              <Button
                href={prevChapter}
                variant="outline"
                size="sm"
                aria-label="Previous Chapter"
                className="min-h-11 px-3"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline">Previous</span>
              </Button>
            ) : null}
            {nextChapter ? (
              <Button
                href={nextChapter}
                variant="outline"
                size="sm"
                aria-label="Next Chapter"
                className="min-h-11 px-3"
              >
                <span className="hidden sm:inline">Next</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            ) : null}
          </nav>

          <Link
            href={catalogHref}
            aria-label="Back to catalog"
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-control px-2 type-nav font-semibold text-ink-secondary transition-colors duration-fast hover:text-primary sm:px-3"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Catalog</span>
          </Link>
        </div>
      </header>

      <section
        aria-label="PDF document viewer"
        className="relative min-h-0 flex-1 overflow-auto bg-sunken px-2 py-3 md:px-6 md:py-5"
      >
        <div className="h-full min-h-[24rem] overflow-hidden rounded-card border border-line bg-card shadow-card">
          <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js">
            <Viewer
              key={viewerKey}
              fileUrl={file}
              renderLoader={(percentages) => <ReaderLoading percentages={percentages} />}
              renderError={(error) => (
                <ReaderError error={error} onRetry={handleRetry} />
              )}
            />
          </Worker>
        </div>
      </section>
    </div>
  );
}

function ReaderLoading({ percentages }: { percentages?: number | number[] }) {
  const progress = getProgress(percentages);

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex h-full min-h-[18rem] flex-col items-center justify-center gap-4 bg-card p-8 text-center"
    >
      <div className="relative size-12" aria-hidden="true">
        <span className="absolute inset-0 rounded-full border-4 border-line" />
        <span className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-primary" />
      </div>
      <div>
        <p className="type-card text-ink">Preparing the document</p>
        <p className="type-secondary text-ink-secondary">
          {progress === null ? "Loading the PDF reader…" : `Loading… ${progress}%`}
        </p>
      </div>
      {progress === null ? null : (
        <div className="h-1.5 w-48 overflow-hidden rounded-full bg-subtle" aria-hidden="true">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-base ease-academic"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  );
}

function ReaderError({ error, onRetry }: { error: LoadError; onRetry: () => void }) {
  return (
    <div className="flex h-full min-h-[18rem] items-center justify-center bg-card p-4 md:p-8">
      <ErrorState
        title="This document could not be opened"
        description={
          <>
            {error.message ? (
              <span className="break-words">{error.message}</span>
            ) : (
              <span>The PDF could not be loaded. Check your connection and try again.</span>
            )}
            <span className="mt-2 block text-ink-muted">
              If it still fails, return to the catalog and reopen the chapter.
            </span>
          </>
        }
        onRetry={onRetry}
        retryLabel="Try again"
        className="w-full max-w-lg"
      />
    </div>
  );
}

function getFileTitle(file: string) {
  const fileName = file.split("/").pop() ?? "";
  let decoded = fileName;

  try {
    decoded = decodeURIComponent(fileName);
  } catch {
    decoded = fileName;
  }

  return decoded.replace(/\.pdf$/i, "") || null;
}

function getProgress(percentages?: number | number[]) {
  if (Array.isArray(percentages)) {
    const values = percentages.filter((value) => Number.isFinite(value));
    if (values.length === 0) return null;
    return Math.max(0, Math.min(100, Math.round(Math.max(...values))));
  }

  if (typeof percentages === "number" && Number.isFinite(percentages)) {
    return Math.max(0, Math.min(100, Math.round(percentages)));
  }

  return null;
}

function formatLabel(part: string) {
  if (/^sss-\d+$/i.test(part)) {
    return `SSS ${part.split("-")[1]}`;
  }

  return part
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}
