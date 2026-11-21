// app/high-school/english-literature/sss-1/reader/[chapter]/page.tsx

"use client";

import { useParams } from "next/navigation";
import dynamic from "next/dynamic";
import { EnglishLiteratureSSS2chapters, EnglishLiteratureSSS2basePath } from "../../chapters";
import { ErrorState } from "@/app/components/ui";

const ReaderClient = dynamic(() => import("@/app/components/common/ReaderClient"), { ssr: false });

export default function ReaderPage() {
  const { chapter } = useParams(); // e.g., "1", "2", etc.
  const chapterNumber = Number(chapter);

  // Get the current chapter data
  const current = EnglishLiteratureSSS2chapters[chapterNumber - 1];
  if (!current) {
    const catalogHref = EnglishLiteratureSSS2basePath.replace(/\/reader\/?$/, "");

  return (
    <div className="flex h-dvh items-center justify-center bg-page p-5">
      <ErrorState
        title="Chapter not found"
        description="This chapter is not available in the catalog. Return to the catalog to choose another chapter."
        homeHref={catalogHref}
        headingLevel={1}
        className="w-full max-w-lg"
      />
    </div>
  );
  }

  // Determine prev and next chapters (URLs)
  const prevChapter =
    chapterNumber > 1
      ? `${EnglishLiteratureSSS2basePath}/${chapterNumber - 1}`
      : null;
  const nextChapter =
    chapterNumber < EnglishLiteratureSSS2chapters.length
      ? `${EnglishLiteratureSSS2basePath}/${chapterNumber + 1}`
      : null;

  return (
    <ReaderClient
      file={current.file}
      title={current.title}
      chapterNumber={chapterNumber}
      prevChapter={prevChapter}
      nextChapter={nextChapter}
    />
  );
}
