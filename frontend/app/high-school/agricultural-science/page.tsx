import { LevelDirectory } from "@/app/components/high-school/LevelDirectory";
import { getSubject } from "@/app/components/high-school/subjects";
import { createSubjectMetadata } from "@/app/lib/metadata";

export const metadata = createSubjectMetadata("Agricultural Science", "agricultural-science");

export default function AgriculturalScienceHighSchool() {
  return <LevelDirectory subject={getSubject("agricultural-science")} />;
}
