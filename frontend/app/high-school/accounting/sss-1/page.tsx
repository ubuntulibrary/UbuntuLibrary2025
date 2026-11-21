// app/high-school/accounting/page.tsx
import BookList from "@/app/components/common/BookList";
import { AccountingSSS1chapters, AccountingSSS1basePath } from "./chapters";
import { createCatalogMetadata } from "@/app/lib/metadata";

export const metadata = createCatalogMetadata({ subjectName: "Accounting", subjectSlug: "accounting", levelName: "SSS 1", levelSlug: "sss-1" });

export default function AccountingHighSchoolBooks() {
  return (
    <BookList
      subject="Accounting"
      description="Master the principles of recording, analyzing, and interpreting financial information for sound decision-making."
      chapters={AccountingSSS1chapters}
      basePath={AccountingSSS1basePath}
    />
  );
}
