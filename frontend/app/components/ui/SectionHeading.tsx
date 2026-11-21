import type { ReactNode } from "react";

type HeadingLevel = "h1" | "h2" | "h3";
type Align = "left" | "center";

export type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  accent?: boolean;
  level?: HeadingLevel;
  align?: Align;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  accent = false,
  level = "h2",
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const Heading = level;

  return (
    <div
      className={`${align === "center" ? "mx-auto text-center" : "text-left"} ${className}`.trim()}
    >
      {eyebrow ? (
        <p className="type-caption mb-3 font-semibold uppercase tracking-[0.16em] text-gold-text">
          {eyebrow}
        </p>
      ) : null}
      <Heading className="type-h2 text-ink">{title}</Heading>
      {accent ? (
        <div
          className={`mt-4 h-0.5 w-16 bg-gold ${align === "center" ? "mx-auto" : ""}`.trim()}
          aria-hidden="true"
        />
      ) : null}
      {description ? (
        <div className="type-body mt-4 max-w-[65ch] text-ink-secondary">{description}</div>
      ) : null}
    </div>
  );
}
