import { ArrowDown, BookOpen, Layers, Library } from "lucide-react";
import { Button, PageContainer, SectionContainer } from "@/app/components/ui";
import { HIGH_SCHOOL_CATALOG_COUNT, HIGH_SCHOOL_CHAPTER_COUNT, highSchoolSubjects } from "./subjects";

export function HighSchoolHero() {
  return (
    <SectionContainer spacing="none" className="bg-page">
      <PageContainer className="grid gap-10 py-10 md:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14 lg:py-20">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-academic-gold" aria-hidden="true" />
            <p className="type-caption font-semibold uppercase tracking-[0.18em] text-gold-text">
              HIGH SCHOOL LIBRARY
            </p>
          </div>

          <h1 className="type-hero mt-5 text-ink">Explore Your Academic Subjects</h1>

          <p className="type-body mt-6 max-w-[62ch] text-ink-secondary">
            Discover secondary-school learning resources organized by subject, educational level,
            and chapter. Choose a subject and begin exploring the materials available in
            Pan-African Library.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="#subjects" size="lg" className="w-full sm:w-auto">
              Browse subjects
              <ArrowDown className="size-5" aria-hidden="true" />
            </Button>
            <Button href="/" variant="outline" size="lg" className="w-full sm:w-auto">
              Back to home
            </Button>
          </div>
        </div>

        <div className="relative min-h-[18rem] overflow-hidden rounded-panel border border-academic-gold/60 bg-deep-green p-6 text-ivory shadow-card sm:min-h-[20rem]">
          <div
            className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full border border-academic-gold/20"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-14 -left-14 size-48 rotate-45 border border-academic-gold/20"
            aria-hidden="true"
          />

          <div className="relative z-10 flex items-start justify-between gap-4">
            <div>
              <p className="type-caption font-semibold uppercase tracking-[0.2em] text-academic-gold">
                Library at a glance
              </p>
              <p className="type-card mt-1 text-ivory">High School Books</p>
            </div>
            <Library className="size-6 shrink-0 text-academic-gold" aria-hidden="true" />
          </div>

          <dl className="relative z-10 mt-8 grid grid-cols-3 gap-3 border-y border-academic-gold/40 py-5 text-center">
            <div>
              <dt className="sr-only">Subjects</dt>
              <dd className="type-h2 text-academic-gold">{highSchoolSubjects.length}</dd>
              <p className="type-caption mt-1 text-ivory/80">Subjects</p>
            </div>
            <div>
              <dt className="sr-only">Chapter catalogs</dt>
              <dd className="type-h2 text-academic-gold">{HIGH_SCHOOL_CATALOG_COUNT}</dd>
              <p className="type-caption mt-1 text-ivory/80">Catalogs</p>
            </div>
            <div>
              <dt className="sr-only">Chapters</dt>
              <dd className="type-h2 text-academic-gold">{HIGH_SCHOOL_CHAPTER_COUNT}</dd>
              <p className="type-caption mt-1 text-ivory/80">Chapters</p>
            </div>
          </dl>

          <div className="relative z-10 mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-ivory/80">
            <span className="flex items-center gap-2 type-caption">
              <BookOpen className="size-4 text-academic-gold" aria-hidden="true" />
              Chapter-by-chapter reading
            </span>
            <span className="flex items-center gap-2 type-caption">
              <Layers className="size-4 text-academic-gold" aria-hidden="true" />
              SSS 1–3 where applicable
            </span>
          </div>
        </div>
      </PageContainer>
    </SectionContainer>
  );
}
