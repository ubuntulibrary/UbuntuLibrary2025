import { BookOpen } from "lucide-react";
import type { ReactNode } from "react";
import { AcademicCard } from "./AcademicCard";
import { Button } from "./Button";
import { PageContainer } from "./PageContainer";
import { SectionContainer } from "./SectionContainer";
import { SectionHeading } from "./SectionHeading";
import { StatusBadge } from "./StatusBadge";

export type ComingSoonPageProps = {
  title: string;
  description: string;
  eyebrow?: string;
  heading?: string;
  supportingMessage?: string;
  icon?: ReactNode;
  backHref?: string;
  backLabel?: string;
  availableHref?: string;
  availableLabel?: string;
};

export function ComingSoonPage({
  title,
  description,
  eyebrow,
  heading,
  supportingMessage,
  icon = <BookOpen className="size-7" aria-hidden="true" />,
  backHref = "/",
  backLabel = "Back to home",
  availableHref,
  availableLabel = "Explore High School Books",
}: ComingSoonPageProps) {
  return (
    <SectionContainer spacing="default" className="bg-page">
      <PageContainer variant="reading">
        <AcademicCard variant="featured" className="flex flex-col items-center gap-6 text-center">
          <div className="flex w-full flex-col items-center gap-4">
            <div
              className="flex size-14 items-center justify-center rounded-full bg-card text-primary shadow-card"
              aria-hidden="true"
            >
              {icon}
            </div>
            {heading ? (
              <p className="type-caption font-semibold uppercase tracking-[0.18em] text-gold-text">
                {title}
              </p>
            ) : null}
            <StatusBadge variant="coming-soon">Coming Soon</StatusBadge>
          </div>

          <div className="w-full">
            <SectionHeading
              level="h1"
              eyebrow={eyebrow}
              title={heading ?? title}
              description={description}
              align="center"
              accent
            />
          </div>

          {supportingMessage ? (
            <div className="w-full rounded-card border border-line bg-card p-4 md:p-5">
              <p className="type-secondary text-ink-secondary">{supportingMessage}</p>
            </div>
          ) : null}

          <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
            {availableHref ? (
              <Button href={availableHref} size="lg" className="w-full sm:w-auto">
                {availableLabel}
              </Button>
            ) : null}
            <Button href={backHref} variant="outline" size="lg" className="w-full sm:w-auto">
              {backLabel}
            </Button>
          </div>
        </AcademicCard>
      </PageContainer>
    </SectionContainer>
  );
}
