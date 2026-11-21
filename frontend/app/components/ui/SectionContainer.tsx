import type { HTMLAttributes, ReactNode } from "react";

type Spacing = "default" | "compact" | "none";

const spacingClasses: Record<Spacing, string> = {
  default: "py-[var(--space-section-mobile)] md:py-[var(--space-section-desktop)]",
  compact: "py-8 md:py-12",
  none: "",
};

export type SectionContainerProps = HTMLAttributes<HTMLElement> & {
  spacing?: Spacing;
  children: ReactNode;
};

export function SectionContainer({
  spacing = "default",
  className = "",
  children,
  ...props
}: SectionContainerProps) {
  return (
    <section className={`w-full ${spacingClasses[spacing]} ${className}`.trim()} {...props}>
      {children}
    </section>
  );
}
