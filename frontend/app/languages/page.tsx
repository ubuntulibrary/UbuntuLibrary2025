import {
  availableCollectionHref,
  homeHref,
  upcomingCollections,
} from "@/app/components/collections/upcomingCollections";
import { ComingSoonPage } from "@/app/components/ui";
import { createPageMetadata } from "@/app/lib/metadata";

const collection = upcomingCollections.languages;

export const metadata = createPageMetadata({
  title: collection.title,
  description: collection.metadataDescription,
  path: "/languages",
});

export default function LanguagesPage() {
  return (
    <ComingSoonPage
      title={collection.title}
      eyebrow={collection.eyebrow}
      heading={collection.heading}
      description={collection.description}
      supportingMessage={collection.supportingMessage}
      icon={<collection.icon className="size-7" aria-hidden="true" />}
      availableHref={availableCollectionHref}
      availableLabel="Explore High School Books"
      backHref={homeHref}
      backLabel="Back to Homepage"
    />
  );
}
