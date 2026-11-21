// app/high-school/english-literature/reader/layout.tsx

import { createReaderMetadata } from "@/app/lib/metadata";

export const metadata = createReaderMetadata({ subjectName: "English Literature", subjectSlug: "english-literature", levelName: "SSS 2", levelSlug: "sss-2" });

export default function ReaderLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-full">
      {children} {/* no padding */}
    </div>
  );
}
