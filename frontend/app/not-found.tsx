import { ErrorState } from "@/app/components/ui";
import { createPageMetadata } from "@/app/lib/metadata";

export const metadata = createPageMetadata({
  title: "Page not found",
  description: "The page you requested is not available in Pan-African Library.",
  path: "/",
  indexable: false,
});

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-page px-5 py-16">
      <ErrorState
        title="Page not found"
        description="The page you requested is not available. You can return to the homepage and continue exploring the library."
        homeHref="/"
        headingLevel={1}
        className="w-full max-w-xl"
      />
    </div>
  );
}
