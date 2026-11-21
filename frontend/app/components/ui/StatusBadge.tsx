import type { HTMLAttributes, ReactNode } from "react";

type Variant = "available" | "coming-soon" | "success" | "warning" | "error" | "neutral";

const variantClasses: Record<Variant, string> = {
  available: "border-success bg-success-surface text-success-text",
  "coming-soon": "border-warning bg-warning-surface text-warning-text",
  success: "border-success bg-success-surface text-success-text",
  warning: "border-warning bg-warning-surface text-warning-text",
  error: "border-red bg-red-surface text-red-text",
  neutral: "border-line bg-subtle text-ink-secondary",
};

export type StatusBadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: Variant;
  children: ReactNode;
};

export function StatusBadge({
  variant = "neutral",
  className = "",
  children,
  ...props
}: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex min-h-7 items-center gap-1.5 rounded-full border px-3 py-1 type-caption font-semibold ${variantClasses[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}
