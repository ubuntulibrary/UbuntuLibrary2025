// app/high-school/history/page.tsx
import BookList from "@/app/components/common/BookList";
import { MathematicsSSS3chapters, MathematicsSSS3basePath } from "./chapters";
import { createCatalogMetadata } from "@/app/lib/metadata";

export const metadata = createCatalogMetadata({ subjectName: "Mathematics", subjectSlug: "mathematics", levelName: "SSS 3", levelSlug: "sss-3" });

export default function MathematicsHighSchoolBooks() {
  return (
    <BookList
      subject="Mathematics"
      description="Strengthen your problem-solving skills and explore the logic that shapes numbers and patterns."
      chapters={MathematicsSSS3chapters}
      basePath={MathematicsSSS3basePath}
    />
  );
}
