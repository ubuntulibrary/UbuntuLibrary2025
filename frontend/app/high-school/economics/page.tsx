import { LevelDirectory } from "@/app/components/high-school/LevelDirectory";
import { getSubject } from "@/app/components/high-school/subjects";
import { createSubjectMetadata } from "@/app/lib/metadata";

export const metadata = createSubjectMetadata("Economics", "economics");

export default function EconomicsHighSchool() {
  return <LevelDirectory subject={getSubject("economics")} />;
}
