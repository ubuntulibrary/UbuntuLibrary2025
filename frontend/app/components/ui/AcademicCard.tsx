import type { HTMLAttributes, ReactNode } from "react";

type Variant = "default" | "interactive" | "featured" | "subtle";

const variantClasses: Record<Variant, string> = {
  default: "border-line bg-card shadow-card",
  interactive:
    "border-line bg-card shadow-card transition-colors duration-base ease-academic hover:border-primary hover:shadow-card-hover",
  featured: "border-gold bg-gold-surface shadow-card",
  subtle: "border-transparent bg-subtle shadow-none",
};

export type AcademicCardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: Variant;
  children: ReactNode;
};

export function AcademicCard({
  variant = "default",
  className = "",
  children,
  ...props
}: AcademicCardProps) {
  return (
    <div
      className={`rounded-card border p-[var(--space-card)] ${variantClasses[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}
