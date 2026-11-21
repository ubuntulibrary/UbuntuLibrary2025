import { LevelDirectory } from "@/app/components/high-school/LevelDirectory";
import { getSubject } from "@/app/components/high-school/subjects";
import { createSubjectMetadata } from "@/app/lib/metadata";

export const metadata = createSubjectMetadata("Government", "government");

export default function GovernmentHighSchool() {
  return <LevelDirectory subject={getSubject("government")} />;
}
