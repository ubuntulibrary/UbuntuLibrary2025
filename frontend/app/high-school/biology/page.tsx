import { LevelDirectory } from "@/app/components/high-school/LevelDirectory";
import { getSubject } from "@/app/components/high-school/subjects";
import { createSubjectMetadata } from "@/app/lib/metadata";

export const metadata = createSubjectMetadata("Biology", "biology");

export default function BiologyHighSchool() {
  return <LevelDirectory subject={getSubject("biology")} />;
}
