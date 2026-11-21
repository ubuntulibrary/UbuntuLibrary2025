import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AcademicCard, StatusBadge } from "@/app/components/ui";
import type { CollectionCategory } from "./collections";

type CollectionCardProps = {
  collection: CollectionCategory;
  className?: string;
};

export function CollectionCard({ collection, className = "" }: CollectionCardProps) {
  const Icon = collection.icon;

  return (
    <Link
      href={collection.href}
      className={`group block h-full rounded-card ${className}`.trim()}
      aria-label={`${collection.title} — ${collection.status}`}
    >
      <AcademicCard
        variant={collection.statusVariant === "available" ? "featured" : "interactive"}
        className="flex h-full min-h-[15rem] flex-col"
      >
        <div className="flex items-start justify-between gap-4">
          <span className="flex size-11 items-center justify-center rounded-control border border-line bg-card/70 text-primary">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <ArrowUpRight
            className="size-5 shrink-0 text-ink-muted transition-transform duration-fast ease-academic group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </div>

        <h3 className="type-card mt-5 text-ink">{collection.title}</h3>
        <p className="type-secondary mt-2 flex-1 text-ink-secondary">{collection.description}</p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <StatusBadge variant={collection.statusVariant}>{collection.status}</StatusBadge>
          <span className="type-caption font-semibold text-primary">
            Explore <span className="sr-only">{collection.title}</span>
          </span>
        </div>
      </AcademicCard>
    </Link>
  );
}
