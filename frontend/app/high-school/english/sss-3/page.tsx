// app/high-school/history/page.tsx
import BookList from "@/app/components/common/BookList";
import { EnglishSSS3chapters, EnglishSSS3basePath } from "./chapters";
import { createCatalogMetadata } from "@/app/lib/metadata";

export const metadata = createCatalogMetadata({ subjectName: "English", subjectSlug: "english", levelName: "SSS 3", levelSlug: "sss-3" });

export default function EnglishHighSchoolBooks() {
  return (
    <BookList
      subject="English"
      description="Build strong communication skills through reading, writing, and the power of language."
      chapters={EnglishSSS3chapters}
      basePath={EnglishSSS3basePath}
    />
  );
}
