// app/high-school/history/page.tsx
import BookList from "@/app/components/common/BookList";
import { MathematicsSSS2chapters, MathematicsSSS2basePath } from "./chapters";
import { createCatalogMetadata } from "@/app/lib/metadata";

export const metadata = createCatalogMetadata({ subjectName: "Mathematics", subjectSlug: "mathematics", levelName: "SSS 2", levelSlug: "sss-2" });

export default function MathematicsHighSchoolBooks() {
  return (
    <BookList
      subject="Mathematics"
      description="Strengthen your problem-solving skills and explore the logic that shapes numbers and patterns."
      chapters={MathematicsSSS2chapters}
      basePath={MathematicsSSS2basePath}
    />
  );
}
