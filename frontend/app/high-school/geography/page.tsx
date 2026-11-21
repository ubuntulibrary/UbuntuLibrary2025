import { LevelDirectory } from "@/app/components/high-school/LevelDirectory";
import { getSubject } from "@/app/components/high-school/subjects";
import { createSubjectMetadata } from "@/app/lib/metadata";

export const metadata = createSubjectMetadata("Geography", "geography");

export default function GeographyHighSchool() {
  return <LevelDirectory subject={getSubject("geography")} />;
}
