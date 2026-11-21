"use client";

import { useParams } from "next/navigation";
import dynamic from "next/dynamic";
import { AgriculturalScienceSSS2chapters, AgriculturalScienceSSS2basePath } from "../../chapters";
import { ErrorState } from "@/app/components/ui";

const ReaderClient = dynamic(() => import("@/app/components/common/ReaderClient"), { ssr: false });

export default function ReaderPage() {
  const { chapter } = useParams(); // e.g., "1", "2", etc.
  const chapterNumber = Number(chapter);

  // Get the current chapter data
  const current = AgriculturalScienceSSS2chapters[chapterNumber - 1];
  if (!current) {
    const catalogHref = AgriculturalScienceSSS2basePath.replace(/\/reader\/?$/, "");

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
      ? `${AgriculturalScienceSSS2basePath}/${chapterNumber - 1}`
      : null;
  const nextChapter =
    chapterNumber < AgriculturalScienceSSS2chapters.length
      ? `${AgriculturalScienceSSS2basePath}/${chapterNumber + 1}`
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
