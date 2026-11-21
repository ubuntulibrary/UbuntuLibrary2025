"use client";

import { ErrorState } from "@/app/components/ui";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-page px-5 py-16">
      <ErrorState
        title="Something went wrong"
        description="This section could not be loaded. Try again, or return to the homepage."
        onRetry={reset}
        homeHref="/"
        headingLevel={1}
        className="w-full max-w-xl"
      />
    </div>
  );
}
