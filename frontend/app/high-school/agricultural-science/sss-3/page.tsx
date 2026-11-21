// app/high-school/AgriculturalScience/page.tsx
import BookList from "@/app/components/common/BookList";
import { AgriculturalScienceSSS3chapters, AgriculturalScienceSSS3basePath } from "./chapters";
import { createCatalogMetadata } from "@/app/lib/metadata";

export const metadata = createCatalogMetadata({ subjectName: "Agricultural Science", subjectSlug: "agricultural-science", levelName: "SSS 3", levelSlug: "sss-3" });

export default function AgriculturalScienceHighSchoolBooks() {
  return (
    <BookList
      subject="Agricultural Science"
      description="Discover the science behind farming, food production, and sustainable use of natural resources."
      chapters={AgriculturalScienceSSS3chapters}
      basePath={AgriculturalScienceSSS3basePath}
    />
  );
}
