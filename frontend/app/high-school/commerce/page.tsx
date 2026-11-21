import { LevelDirectory } from "@/app/components/high-school/LevelDirectory";
import { getSubject } from "@/app/components/high-school/subjects";
import { createSubjectMetadata } from "@/app/lib/metadata";

export const metadata = createSubjectMetadata("Commerce", "commerce");

export default function CommerceHighSchool() {
  return <LevelDirectory subject={getSubject("commerce")} />;
}
