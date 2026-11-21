import { LevelDirectory } from "@/app/components/high-school/LevelDirectory";
import { getSubject } from "@/app/components/high-school/subjects";
import { createSubjectMetadata } from "@/app/lib/metadata";

export const metadata = createSubjectMetadata("Mathematics", "mathematics");

export default function MathematicsHighSchool() {
  return <LevelDirectory subject={getSubject("mathematics")} />;
}
