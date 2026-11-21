import { AlertTriangle } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./Button";

export type ErrorStateProps = {
  title?: string;
  description?: ReactNode;
  onRetry?: () => void;
  retryLabel?: string;
  homeHref?: string;
  headingLevel?: 1 | 2;
  className?: string;
};

export function ErrorState({
  title = "Something went wrong",
  description = "We could not load this content. Please try again.",
  onRetry,
  retryLabel = "Try again",
  homeHref,
  headingLevel = 2,
  className = "",
}: ErrorStateProps) {
  const Heading = headingLevel === 1 ? "h1" : "h2";

  return (
    <div
      role="alert"
      className={`flex flex-col items-center gap-4 rounded-card border border-red bg-red-surface p-[var(--space-card)] text-center ${className}`.trim()}
    >
      <div
        className="flex size-12 items-center justify-center rounded-full bg-card text-red-text"
        aria-hidden="true"
      >
        <AlertTriangle className="size-6" />
      </div>
      <Heading className="type-h2 text-ink">{title}</Heading>
      <div className="type-body max-w-[52ch] text-ink-secondary">{description}</div>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        {onRetry ? (
          <Button onClick={onRetry} variant="primary">
            {retryLabel}
          </Button>
        ) : null}
        {homeHref ? (
          <Button href={homeHref} variant="outline">
            Back to home
          </Button>
        ) : null}
      </div>
    </div>
  );
}
