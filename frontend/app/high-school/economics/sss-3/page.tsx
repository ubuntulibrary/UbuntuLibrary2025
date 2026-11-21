// app/high-school/economics/page.tsx
import BookList from "@/app/components/common/BookList";
import { EconomicsSSS3chapters, EconomicsSSS3basePath } from "./chapters";
import { createCatalogMetadata } from "@/app/lib/metadata";

export const metadata = createCatalogMetadata({ subjectName: "Economics", subjectSlug: "economics", levelName: "SSS 3", levelSlug: "sss-3" });

export default function EconomicsHighSchoolBooks() {
  return (
    <BookList
      subject="Economics"
      description="Understand how money, markets, and choices shape societies and influence the world around us."
      chapters={EconomicsSSS3chapters}
      basePath={EconomicsSSS3basePath}
    />
  );
}
