import { LevelDirectory } from "@/app/components/high-school/LevelDirectory";
import { getSubject } from "@/app/components/high-school/subjects";
import { createSubjectMetadata } from "@/app/lib/metadata";

export const metadata = createSubjectMetadata("Physics", "physics");

export default function PhysicsHighSchool() {
  return <LevelDirectory subject={getSubject("physics")} />;
}
