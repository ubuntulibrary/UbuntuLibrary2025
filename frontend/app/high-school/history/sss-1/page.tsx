// app/high-school/history/page.tsx
import BookList from "@/app/components/common/BookList";
import { HistorySSS1chapters, HistorySSS1basePath } from "./chapters";
import { createCatalogMetadata } from "@/app/lib/metadata";

export const metadata = createCatalogMetadata({ subjectName: "History", subjectSlug: "history", levelName: "SSS 1", levelSlug: "sss-1" });

export default function HistoryHighSchoolBooks() {
  return (
    <BookList
      subject="History"
      description="Dive into key chapters of history and discover the stories that shaped our world."
      chapters={HistorySSS1chapters}
      basePath={HistorySSS1basePath}
    />
  );
}
