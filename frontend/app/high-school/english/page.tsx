import { LevelDirectory } from "@/app/components/high-school/LevelDirectory";
import { getSubject } from "@/app/components/high-school/subjects";
import { createSubjectMetadata } from "@/app/lib/metadata";

export const metadata = createSubjectMetadata("English", "english");

export default function EnglishHighSchool() {
  return <LevelDirectory subject={getSubject("english")} />;
}
