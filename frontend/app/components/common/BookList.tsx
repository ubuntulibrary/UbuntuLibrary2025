import Link from "next/link";
import { ArrowRight, BookOpen, Info } from "lucide-react";
import { Breadcrumb } from "@/app/components/common/Breadcrumb";
import {
  AcademicCard,
  Button,
  EmptyState,
  PageContainer,
  SectionContainer,
  StatusBadge,
} from "@/app/components/ui";

export interface Chapter {
  title: string;
  file: string;
}

interface BookListProps {
  subject: string;
  description?: string;
  chapters: Chapter[];
  basePath: string;
}

function catalogDetails(basePath: string) {
  const pathParts = basePath.split("/").filter(Boolean);
  const readerIndex = pathParts.indexOf("reader");
  const catalogParts = readerIndex === -1 ? pathParts : pathParts.slice(0, readerIndex);
  const levelSlug = catalogParts.length >= 3 ? catalogParts[2] : undefined;
  const levelLabel = levelSlug
    ? levelSlug.replace(/^sss-(\d)$/i, "SSS $1")
    : undefined;
  const subjectHref =
    catalogParts.length >= 2 ? `/${catalogParts.slice(0, 2).join("/")}` : "/high-school";

  return { levelLabel, subjectHref };
}

export default function BookList({ subject, description, chapters, basePath }: BookListProps) {
  const { levelLabel, subjectHref } = catalogDetails(basePath);

  return (
    <SectionContainer spacing="default" className="bg-page">
      <PageContainer>
        <Breadcrumb />

        <header className="mt-6 max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-academic-gold" aria-hidden="true" />
            <p className="type-caption font-semibold uppercase tracking-[0.18em] text-gold-text">
              {levelLabel ? `${levelLabel} chapter catalog` : "Chapter catalog"}
            </p>
          </div>

          <h1 className="type-h1 mt-5 text-ink">
            Explore{" "}
            <Link href={subjectHref} className="text-primary hover:underline">
              {subject}
            </Link>{" "}
            Resources
          </h1>

          {description ? (
            <p className="type-body mt-4 max-w-[62ch] text-ink-secondary">{description}</p>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <StatusBadge variant="available">{chapters.length} chapters</StatusBadge>
            <StatusBadge variant="neutral">{levelLabel ?? "Complete catalog"}</StatusBadge>
            <Button href={subjectHref} variant="outline" size="sm">
              Back to subject
            </Button>
          </div>

          {!levelLabel ? (
            <div className="mt-5 flex items-start gap-3 rounded-card border border-info bg-info-surface p-4">
              <Info className="mt-0.5 size-5 shrink-0 text-info-text" aria-hidden="true" />
              <p className="type-secondary text-ink-secondary">
                This subject is organized as one complete catalog rather than separate SSS level
                catalogs.
              </p>
            </div>
          ) : null}
        </header>

        {chapters.length > 0 ? (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {chapters.map((chapter, index) => (
              <AcademicCard
                key={chapter.file}
                variant="interactive"
                className="flex h-full flex-col"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex size-10 items-center justify-center rounded-control border border-line bg-subtle text-primary">
                    <BookOpen className="size-5" aria-hidden="true" />
                  </span>
                  <StatusBadge variant="neutral">PDF</StatusBadge>
                </div>

                <h2 className="type-card mt-5 text-ink">{chapter.title}</h2>

                <div className="mt-auto pt-6">
                  <Link
                    href={`${basePath}/${index + 1}`}
                    className="type-secondary inline-flex min-h-9 items-center gap-2 font-semibold text-primary transition-colors duration-fast ease-academic hover:text-primary-hover"
                    aria-label={`Read ${chapter.title}`}
                  >
                    Read Now
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </AcademicCard>
            ))}
          </div>
        ) : (
          <EmptyState
            className="mt-10"
            icon={<BookOpen className="size-5" aria-hidden="true" />}
            title="No chapters available"
            description="There are no chapter resources in this catalog yet."
            action={
              <Button href={subjectHref} variant="outline">
                Back to subject
              </Button>
            }
          />
        )}
      </PageContainer>
    </SectionContainer>
  );
}
