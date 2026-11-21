"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { Button, EmptyState } from "@/app/components/ui";
import { SubjectCard } from "./SubjectCard";
import { highSchoolSubjects } from "./subjects";

export function SubjectDirectory() {
  const [query, setQuery] = useState("");

  const filteredSubjects = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();

    if (!normalizedQuery) {
      return highSchoolSubjects;
    }

    return highSchoolSubjects.filter((subject) =>
      subject.name.toLocaleLowerCase().includes(normalizedQuery),
    );
  }, [query]);

  return (
    <div>
      <div className="rounded-card border border-line bg-card p-4 shadow-card md:p-5">
        <label htmlFor="subject-search" className="type-secondary font-semibold text-ink">
          Find a subject
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="subject-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search subjects"
              autoComplete="off"
              aria-describedby="subject-search-help"
              className="min-h-11 w-full rounded-control border border-line-strong bg-page py-2 pl-10 pr-3 type-nav text-ink placeholder:text-ink-muted focus:border-primary"
            />
          </div>
          {query ? (
            <Button type="button" variant="outline" onClick={() => setQuery("")}>
              <X className="size-4" aria-hidden="true" />
              Clear
            </Button>
          ) : null}
        </div>
        <p id="subject-search-help" aria-live="polite" className="type-caption mt-3 text-ink-muted">
          Showing {filteredSubjects.length} of {highSchoolSubjects.length} subjects
        </p>
      </div>

      {filteredSubjects.length > 0 ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSubjects.map((subject) => (
            <SubjectCard key={subject.slug} subject={subject} />
          ))}
        </div>
      ) : (
        <EmptyState
          className="mt-6"
          icon={<Search className="size-5" aria-hidden="true" />}
          title="No subjects found"
          description="Try a different subject name, or clear your search to see every subject."
          action={
            <Button type="button" variant="outline" onClick={() => setQuery("")}>
              Clear search
            </Button>
          }
        />
      )}
    </div>
  );
}
