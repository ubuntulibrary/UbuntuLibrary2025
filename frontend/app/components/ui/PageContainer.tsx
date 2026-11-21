import type { HTMLAttributes, ReactNode } from "react";

type Variant = "page" | "reading" | "catalog" | "wide";

const maxWidths: Record<Variant, string> = {
  page: "var(--layout-page)",
  reading: "var(--layout-reading)",
  catalog: "var(--layout-catalog)",
  wide: "var(--layout-wide)",
};

export type PageContainerProps = HTMLAttributes<HTMLDivElement> & {
  variant?: Variant;
  children: ReactNode;
};

export function PageContainer({
  variant = "page",
  className = "",
  style,
  children,
  ...props
}: PageContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-5 md:px-8 ${className}`.trim()}
      style={{ maxWidth: maxWidths[variant], ...style }}
      {...props}
    >
      {children}
    </div>
  );
}
