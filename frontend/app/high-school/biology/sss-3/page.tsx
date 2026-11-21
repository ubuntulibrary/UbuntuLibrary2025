// app/high-school/biology/page.tsx
import BookList from "@/app/components/common/BookList";
import { BiologySSS3chapters, BiologySSS3basePath } from "./chapters";
import { createCatalogMetadata } from "@/app/lib/metadata";

export const metadata = createCatalogMetadata({ subjectName: "Biology", subjectSlug: "biology", levelName: "SSS 3", levelSlug: "sss-3" });

export default function BiologyHighSchoolBooks() {
  return (
    <BookList
      subject="Biology"
      description="Study living organisms, their structures, and the vital processes that sustain life on Earth."
      chapters={BiologySSS3chapters}
      basePath={BiologySSS3basePath}
    />
  );
}
