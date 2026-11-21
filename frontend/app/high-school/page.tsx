import { BookOpen, Compass, GraduationCap, Layers } from "lucide-react";
import {
  AcademicCard,
  PageContainer,
  SectionContainer,
  SectionHeading,
} from "@/app/components/ui";
import { HighSchoolHero } from "@/app/components/high-school/HighSchoolHero";
import { HighSchoolBreadcrumb } from "@/app/components/high-school/HighSchoolBreadcrumb";
import { SubjectDirectory } from "@/app/components/high-school/SubjectDirectory";
import { createPageMetadata } from "@/app/lib/metadata";

export const metadata = createPageMetadata({
  title: "High School Books",
  description:
    "Explore secondary-school subjects, class levels, and chapter resources in the Pan-African Library high school collection.",
  path: "/high-school",
});

const steps = [
  {
    number: "01",
    title: "Choose a subject",
    description:
      "Browse the full subject directory or search by name to find the subject you need.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Select a class level",
    description:
      "Subjects organized for senior secondary school open a clear SSS 1–3 level picker.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Read by chapter",
    description:
      "Open a chapter catalog, then choose an individual chapter resource to read.",
    icon: BookOpen,
  },
];

export default function HighSchoolPage() {
  return (
    <>
      <HighSchoolHero />

      <SectionContainer id="subjects" spacing="default" className="bg-subtle">
        <HighSchoolBreadcrumb />

        <PageContainer className="mt-6">
          <SectionHeading
            eyebrow="Subject directory"
            title="Choose a subject"
            description="Browse every available subject or search by name. Subjects with class levels open a level picker; the remaining subjects open their chapter catalog directly."
            accent
          />

          <div className="mt-8">
            <SubjectDirectory />
          </div>
        </PageContainer>
      </SectionContainer>

      <SectionContainer spacing="default" className="bg-page">
        <PageContainer>
          <SectionHeading
            eyebrow="How it works"
            title="From subject to chapter"
            description="A simple path through the high school collection, designed to keep the learning material easy to find."
            accent
          />

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <AcademicCard key={step.number} variant="default" className="flex flex-col">
                  <div className="flex items-center justify-between gap-4">
                    <span className="type-caption font-semibold tracking-[0.16em] text-gold-text">
                      {step.number}
                    </span>
                    <span className="flex size-10 items-center justify-center rounded-control bg-subtle text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="type-card mt-5 text-ink">{step.title}</h3>
                  <p className="type-secondary mt-2 text-ink-secondary">{step.description}</p>
                </AcademicCard>
              );
            })}
          </div>

          <div className="mt-10 flex items-center gap-3 rounded-card border border-gold bg-gold-surface p-4 text-ink-secondary md:p-5">
            <GraduationCap className="size-6 shrink-0 text-gold-text" aria-hidden="true" />
            <p className="type-secondary">
              All listed subjects and chapters are available now in the high school collection.
            </p>
          </div>
        </PageContainer>
      </SectionContainer>
    </>
  );
}
