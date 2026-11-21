// app/high-school/english-literature/page.tsx
import BookList from "@/app/components/common/BookList";
import { EnglishLiteratureSSS2chapters, EnglishLiteratureSSS2basePath } from "./chapters";
import { createCatalogMetadata } from "@/app/lib/metadata";

export const metadata = createCatalogMetadata({ subjectName: "English Literature", subjectSlug: "english-literature", levelName: "SSS 2", levelSlug: "sss-2" });

export default function EnglishLiteratureHighSchoolBooks() {
  return (
    <BookList
      subject="English Literature"
      description="Dive into timeless stories, poems, and plays that reveal the beauty and power of language through the ages."
      chapters={EnglishLiteratureSSS2chapters}
      basePath={EnglishLiteratureSSS2basePath}
    />
  );
}
