import { LevelDirectory } from "@/app/components/high-school/LevelDirectory";
import { getSubject } from "@/app/components/high-school/subjects";
import { createSubjectMetadata } from "@/app/lib/metadata";

export const metadata = createSubjectMetadata("Accounting", "accounting");

export default function AccountingHighSchool() {
  return <LevelDirectory subject={getSubject("accounting")} />;
}
