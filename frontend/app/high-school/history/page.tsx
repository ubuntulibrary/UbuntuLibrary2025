import { LevelDirectory } from "@/app/components/high-school/LevelDirectory";
import { getSubject } from "@/app/components/high-school/subjects";
import { createSubjectMetadata } from "@/app/lib/metadata";

export const metadata = createSubjectMetadata("History", "history");

export default function HistoryHighSchool() {
  return <LevelDirectory subject={getSubject("history")} />;
}
