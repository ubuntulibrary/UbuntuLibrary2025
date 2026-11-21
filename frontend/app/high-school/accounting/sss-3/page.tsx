// app/high-school/accounting/page.tsx
import BookList from "@/app/components/common/BookList";
import { AccountingSSS3chapters, AccountingSSS3basePath } from "./chapters";
import { createCatalogMetadata } from "@/app/lib/metadata";

export const metadata = createCatalogMetadata({ subjectName: "Accounting", subjectSlug: "accounting", levelName: "SSS 3", levelSlug: "sss-3" });

export default function AccountingHighSchoolBooks() {
  return (
    <BookList
      subject="Accounting"
      description="Master the principles of recording, analyzing, and interpreting financial information for sound decision-making."
      chapters={AccountingSSS3chapters}
      basePath={AccountingSSS3basePath}
    />
  );
}
