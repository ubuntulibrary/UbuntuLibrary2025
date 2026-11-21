import Link from "next/link";
import { ArrowUpRight, Layers, ListChecks } from "lucide-react";
import { HighSchoolBreadcrumb } from "./HighSchoolBreadcrumb";
import {
  AcademicCard,
  Button,
  PageContainer,
  SectionContainer,
  StatusBadge,
} from "@/app/components/ui";
import { HIGH_SCHOOL_LEVELS, type SubjectConfig } from "./subjects";

type LevelDirectoryProps = {
  subject: SubjectConfig;
};

export function LevelDirectory({ subject }: LevelDirectoryProps) {
  const Icon = subject.icon;

  return (
    <SectionContainer spacing="default" className="bg-page">
      <HighSchoolBreadcrumb />

      <PageContainer className="mt-6">
        <header className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-academic-gold" aria-hidden="true" />
            <p className="type-caption font-semibold uppercase tracking-[0.18em] text-gold-text">
              Subject
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-start justify-between gap-5">
            <div>
              <h1 className="type-h1 text-ink">{subject.name}</h1>
              <p className="type-body mt-4 max-w-[62ch] text-ink-secondary">
                {subject.description}
              </p>
            </div>
            <span className="flex size-12 shrink-0 items-center justify-center rounded-control border border-line bg-subtle text-primary">
              <Icon className="size-6" aria-hidden="true" />
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <StatusBadge variant="available">3 class levels</StatusBadge>
            <Button href="/high-school" variant="outline" size="sm">
              All subjects
            </Button>
          </div>
        </header>

        <div className="mt-12">
          <div className="flex items-center gap-3">
            <Layers className="size-5 text-primary" aria-hidden="true" />
            <h2 className="type-h2 text-ink">Choose a class level</h2>
          </div>
          <p className="type-secondary mt-2 max-w-[62ch] text-ink-secondary">
            Each level opens its own chapter catalog. Your subject, chapter order, and reading
            links stay the same as you move between levels.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HIGH_SCHOOL_LEVELS.map((level) => (
              <Link
                key={level.slug}
                href={`/high-school/${subject.slug}/${level.slug}`}
                className="group block h-full rounded-card"
                aria-label={`Explore ${level.label} ${subject.name} chapters`}
              >
                <AcademicCard
                  variant="interactive"
                  className="flex h-full min-h-[12rem] flex-col"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="type-caption font-semibold tracking-[0.16em] text-gold-text">
                      {level.number}
                    </span>
                    <ArrowUpRight
                      className="size-5 shrink-0 text-ink-muted transition-transform duration-fast ease-academic group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="type-card mt-5 text-ink">{level.label}</h3>
                  <p className="type-secondary mt-2 flex-1 text-ink-secondary">
                    Explore {level.label} {subject.name} chapters.
                  </p>

                  <div className="mt-5 flex items-center gap-2 type-caption font-semibold text-primary">
                    <ListChecks className="size-4" aria-hidden="true" />
                    View chapter catalog
                  </div>
                </AcademicCard>
              </Link>
            ))}
          </div>
        </div>
      </PageContainer>
    </SectionContainer>
  );
}
