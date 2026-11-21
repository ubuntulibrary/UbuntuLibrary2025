import type { Metadata } from "next";
import { APP_DESCRIPTION, APP_NAME } from "@/app/components/navigation";
import { getCanonicalUrl } from "./site";

type PageMetadataOptions = {
  title: string;
  description?: string;
  path?: string;
  indexable?: boolean;
};

const SOCIAL_IMAGE_PATH = "/images/og-image.png";

export function createPageMetadata({
  title,
  description = APP_DESCRIPTION,
  path = "/",
  indexable = true,
}: PageMetadataOptions): Metadata {
  const canonical = getCanonicalUrl(path);
  const socialTitle = title === APP_NAME ? APP_NAME : `${title} | ${APP_NAME}`;
  const socialImage = canonical
    ? [
        {
          url: SOCIAL_IMAGE_PATH,
          width: 1200,
          height: 630,
          alt: `${APP_NAME} social preview`,
        },
      ]
    : undefined;

  return {
    title,
    description,
    applicationName: APP_NAME,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: "website",
      siteName: APP_NAME,
      title: socialTitle,
      description,
      images: socialImage,
      ...(canonical ? { url: canonical } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: canonical ? [SOCIAL_IMAGE_PATH] : undefined,
    },
    robots: {
      index: indexable,
      follow: indexable,
    },
  };
}

export function createSubjectMetadata(
  name: string,
  slug: string,
  description?: string,
): Metadata {
  return createPageMetadata({
    title: name,
    description:
      description ??
      `Explore ${name} resources and available class levels in Pan-African Library.`,
    path: `/high-school/${slug}`,
  });
}

export function createCatalogMetadata({
  subjectName,
  subjectSlug,
  levelName,
  levelSlug,
  description,
}: {
  subjectName: string;
  subjectSlug: string;
  levelName?: string;
  levelSlug?: string;
  description?: string;
}): Metadata {
  const title = levelName ? `${subjectName} ${levelName}` : subjectName;
  const path = levelSlug
    ? `/high-school/${subjectSlug}/${levelSlug}`
    : `/high-school/${subjectSlug}`;

  return createPageMetadata({
    title,
    description:
      description ?? `Browse ${title} chapter resources in Pan-African Library.`,
    path,
  });
}

export function createReaderMetadata({
  subjectName,
  subjectSlug,
  levelName,
  levelSlug,
}: {
  subjectName: string;
  subjectSlug: string;
  levelName?: string;
  levelSlug?: string;
}): Metadata {
  const title = levelName ? `${subjectName} ${levelName} Reader` : `${subjectName} Reader`;
  const path = levelSlug
    ? `/high-school/${subjectSlug}/${levelSlug}/reader`
    : `/high-school/${subjectSlug}/reader`;

  return createPageMetadata({
    title,
    description: levelName
      ? `Read ${subjectName} chapter PDFs for ${levelName} in Pan-African Library.`
      : `Read ${subjectName} chapter PDFs in Pan-African Library.`,
    path,
  });
}
