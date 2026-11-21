import { BookOpen, GraduationCap, Layers, type LucideIcon } from "lucide-react";
import { AcademicCard, PageContainer, SectionContainer, SectionHeading } from "@/app/components/ui";

type JourneyStep = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

const journeySteps: JourneyStep[] = [
  {
    number: "01",
    title: "Choose a Subject",
    description:
      "Explore the available academic subjects and select the area you want to study.",
    icon: GraduationCap,
  },
  {
    number: "02",
    title: "Select Your Level",
    description:
      "Where applicable, choose your educational level and browse the available chapters.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Start Reading",
    description:
      "Open a chapter and study directly through the library's integrated PDF reader.",
    icon: BookOpen,
  },
];

export function LearningJourney() {
  return (
    <SectionContainer className="bg-page">
      <PageContainer>
        <SectionHeading
          eyebrow="How it works"
          title="Your Journey Through Knowledge"
          description="Finding and reading educational resources should be simple, accessible, and enjoyable."
          accent
        />

        <div className="relative mt-8 grid gap-4 md:grid-cols-3">
          <div
            className="pointer-events-none absolute inset-x-6 top-8 hidden h-px bg-line-strong md:block"
            aria-hidden="true"
          />

          {journeySteps.map((step) => {
            const Icon = step.icon;

            return (
              <AcademicCard key={step.number} className="relative z-10 min-h-[13rem]">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full border border-gold bg-gold-surface type-nav font-bold text-gold-text">
                    {step.number}
                  </span>
                  <Icon className="size-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="type-card mt-5 text-ink">{step.title}</h3>
                <p className="type-secondary mt-2 text-ink-secondary">{step.description}</p>
              </AcademicCard>
            );
          })}
        </div>
      </PageContainer>
    </SectionContainer>
  );
}
