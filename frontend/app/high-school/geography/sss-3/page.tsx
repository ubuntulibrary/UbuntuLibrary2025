// app/high-school/history/page.tsx
import BookList from "@/app/components/common/BookList";
import { GeographySSS3chapters, GeographySSS3basePath } from "./chapters";
import { createCatalogMetadata } from "@/app/lib/metadata";

export const metadata = createCatalogMetadata({ subjectName: "Geography", subjectSlug: "geography", levelName: "SSS 3", levelSlug: "sss-3" });

export default function GeographyHighSchoolBooks() {
  return (
    <BookList
      subject="Geography"
      description="Explore the Earth’s landscapes, climates, and human interactions that shape our world."
      chapters={GeographySSS3chapters}
      basePath={GeographySSS3basePath}
    />
  );
}
