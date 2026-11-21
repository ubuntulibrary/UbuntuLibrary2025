// app/high-school/history/page.tsx
import BookList from "@/app/components/common/BookList";
import { EnglishSSS2chapters, EnglishSSS2basePath } from "./chapters";
import { createCatalogMetadata } from "@/app/lib/metadata";

export const metadata = createCatalogMetadata({ subjectName: "English", subjectSlug: "english", levelName: "SSS 2", levelSlug: "sss-2" });

export default function EnglishHighSchoolBooks() {
  return (
    <BookList
      subject="English"
      description="Build strong communication skills through reading, writing, and the power of language."
      chapters={EnglishSSS2chapters}
      basePath={EnglishSSS2basePath}
    />
  );
}
