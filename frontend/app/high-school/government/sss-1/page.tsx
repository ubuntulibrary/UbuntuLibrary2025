// app/high-school/government/page.tsx
import BookList from "@/app/components/common/BookList";
import { GovernmentSSS1chapters, GovernmentSSS1basePath } from "./chapters";
import { createCatalogMetadata } from "@/app/lib/metadata";

export const metadata = createCatalogMetadata({ subjectName: "Government", subjectSlug: "government", levelName: "SSS 1", levelSlug: "sss-1" });

export default function GovernmentHighSchoolBooks() {
  return (
    <BookList
      subject="Government"
      description="Learn about political systems, leadership, and the structures that guide decision-making in society."
      chapters={GovernmentSSS1chapters}
      basePath={GovernmentSSS1basePath}
    />
  );
}
