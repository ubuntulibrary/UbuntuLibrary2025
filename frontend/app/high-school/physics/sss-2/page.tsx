// app/high-school/Physics/page.tsx
import BookList from "@/app/components/common/BookList";
import { PhysicsSSS2chapters, PhysicsSSS2basePath } from "./chapters";
import { createCatalogMetadata } from "@/app/lib/metadata";

export const metadata = createCatalogMetadata({ subjectName: "Physics", subjectSlug: "physics", levelName: "SSS 2", levelSlug: "sss-2" });

export default function PhysicsHighSchoolBooks() {
  return (
    <BookList
      subject="Physics"
      description="Uncover the laws of motion, energy, and forces that explain how the universe works."
      chapters={PhysicsSSS2chapters}
      basePath={PhysicsSSS2basePath}
    />
  );
}
