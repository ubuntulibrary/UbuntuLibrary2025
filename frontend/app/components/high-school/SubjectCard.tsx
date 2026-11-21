import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AcademicCard, StatusBadge } from "@/app/components/ui";
import type { SubjectConfig } from "./subjects";

type SubjectCardProps = {
  subject: SubjectConfig;
};

export function SubjectCard({ subject }: SubjectCardProps) {
  const Icon = subject.icon;
  const structureLabel =
    subject.structure === "levels" ? "3 class levels" : "Direct catalog";

  return (
    <Link
      href={`/high-school/${subject.slug}`}
      className="group block h-full rounded-card"
      aria-label={`Explore ${subject.name} resources`}
    >
      <AcademicCard variant="interactive" className="flex h-full min-h-[14.5rem] flex-col">
        <div className="flex items-start justify-between gap-4">
          <span className="flex size-11 items-center justify-center rounded-control border border-line bg-subtle text-primary">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <ArrowUpRight
            className="size-5 shrink-0 text-ink-muted transition-transform duration-fast ease-academic group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </div>

        <h3 className="type-card mt-5 text-ink">{subject.name}</h3>
        <p className="type-secondary mt-2 flex-1 text-ink-secondary">{subject.description}</p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <StatusBadge variant="available">{structureLabel}</StatusBadge>
          <span className="type-caption font-semibold text-primary">
            Explore <span className="sr-only">{subject.name}</span>
          </span>
        </div>
      </AcademicCard>
    </Link>
  );
}
