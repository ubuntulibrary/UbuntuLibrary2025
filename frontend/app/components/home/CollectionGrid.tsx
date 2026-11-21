import { PageContainer, SectionContainer, SectionHeading } from "@/app/components/ui";
import { CollectionCard } from "./CollectionCard";
import { homepageCollections } from "./collections";

export function CollectionGrid() {
  return (
    <SectionContainer id="collections" className="bg-subtle">
      <PageContainer>
        <SectionHeading
          eyebrow="Collections"
          title="Explore Our Collections"
          description="From foundational education to African thought, literature, and languages, discover the knowledge that connects learning with our shared future."
          accent
        />

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {homepageCollections.map((collection, index) => {
            let placement = "lg:col-span-2";

            if (index === homepageCollections.length - 2) {
              placement += " lg:col-start-2";
            }

            if (index === homepageCollections.length - 1) {
              placement += " md:col-span-2 lg:col-start-4";
            }

            return (
              <CollectionCard
                key={collection.id}
                collection={collection}
                className={placement}
              />
            );
          })}
        </div>
      </PageContainer>
    </SectionContainer>
  );
}
