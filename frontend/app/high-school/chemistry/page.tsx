import { LevelDirectory } from "@/app/components/high-school/LevelDirectory";
import { getSubject } from "@/app/components/high-school/subjects";
import { createSubjectMetadata } from "@/app/lib/metadata";

export const metadata = createSubjectMetadata("Chemistry", "chemistry");

export default function ChemistryHighSchool() {
  return <LevelDirectory subject={getSubject("chemistry")} />;
}
