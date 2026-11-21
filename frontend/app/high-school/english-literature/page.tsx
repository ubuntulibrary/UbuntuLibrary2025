import { LevelDirectory } from "@/app/components/high-school/LevelDirectory";
import { getSubject } from "@/app/components/high-school/subjects";
import { createSubjectMetadata } from "@/app/lib/metadata";

export const metadata = createSubjectMetadata("English Literature", "english-literature");

export default function EnglishLiteratureHighSchool() {
  return <LevelDirectory subject={getSubject("english-literature")} />;
}
