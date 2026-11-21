// app/high-school/history/reader/layout.tsx

import { createReaderMetadata } from "@/app/lib/metadata";

export const metadata = createReaderMetadata({ subjectName: "Civic Education", subjectSlug: "civic-education" });

export default function ReaderLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-full">
      {children} {/* no padding */}
    </div>
  );
}
