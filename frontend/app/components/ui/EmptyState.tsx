import type { ReactNode } from "react";

export type EmptyStateProps = {
  icon?: ReactNode;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({
  icon,
  title,
  description,
  action,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      role="status"
      className={`flex flex-col items-center gap-4 rounded-card border border-line bg-card p-[var(--space-card)] text-center ${className}`.trim()}
    >
      {icon ? (
        <div
          className="flex size-12 items-center justify-center rounded-full bg-subtle text-primary"
          aria-hidden="true"
        >
          {icon}
        </div>
      ) : null}
      <h2 className="type-h2 text-ink">{title}</h2>
      {description ? (
        <div className="type-body max-w-[52ch] text-ink-secondary">{description}</div>
      ) : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}
