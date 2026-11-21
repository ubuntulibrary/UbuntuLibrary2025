// app/high-school/history/page.tsx
import BookList from "@/app/components/common/BookList";
import { HistorySSS3chapters, HistorySSS3basePath } from "./chapters";
import { createCatalogMetadata } from "@/app/lib/metadata";

export const metadata = createCatalogMetadata({ subjectName: "History", subjectSlug: "history", levelName: "SSS 3", levelSlug: "sss-3" });

export default function HistoryHighSchoolBooks() {
  return (
    <BookList
      subject="History"
      description="Dive into key chapters of history and discover the stories that shaped our world."
      chapters={HistorySSS3chapters}
      basePath={HistorySSS3basePath}
    />
  );
}
