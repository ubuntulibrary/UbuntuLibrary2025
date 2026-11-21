// app/high-school/Chemistry/page.tsx
import BookList from "@/app/components/common/BookList";
import { ChemistrySSS3chapters, ChemistrySSS3basePath } from "./chapters";
import { createCatalogMetadata } from "@/app/lib/metadata";

export const metadata = createCatalogMetadata({ subjectName: "Chemistry", subjectSlug: "chemistry", levelName: "SSS 3", levelSlug: "sss-3" });

export default function ChemistryHighSchoolBooks() {
  return (
    <BookList
      subject="Chemistry"
      description="Explore the composition of matter, chemical reactions, and the principles that power our physical world."
      chapters={ChemistrySSS3chapters}
      basePath={ChemistrySSS3basePath}
    />
  );
}
