import {
  BookOpen,
  Compass,
  GraduationCap,
  Landmark,
  Languages,
  type LucideIcon,
} from "lucide-react";
import { globalNavigation } from "@/app/components/navigation";

export type CollectionAvailability = "available" | "coming-soon";

export type CollectionCategory = {
  id: string;
  title: string;
  description: string;
  href: string;
  status: "Available Now" | "Coming Soon";
  statusVariant: CollectionAvailability;
  icon: LucideIcon;
};

function routeFor(label: string) {
  const item = globalNavigation.find((navigationItem) => navigationItem.label === label);

  if (!item) {
    throw new Error(`Missing navigation destination: ${label}`);
  }

  return item.href;
}

export const homepageCollections: CollectionCategory[] = [
  {
    id: "high-school",
    title: "High School Books",
    description:
      "Explore secondary-school subjects, organized learning materials, and chapter-by-chapter educational resources.",
    href: routeFor("High School"),
    status: "Available Now",
    statusVariant: "available",
    icon: GraduationCap,
  },
  {
    id: "philosophy",
    title: "Philosophy",
    description:
      "Discover African and global philosophical thought, ethics, intellectual traditions, and enduring questions.",
    href: routeFor("Philosophy"),
    status: "Coming Soon",
    statusVariant: "coming-soon",
    icon: Compass,
  },
  {
    id: "politics",
    title: "Politics",
    description:
      "Explore political thought, governance, institutions, leadership, and public life.",
    href: routeFor("Politics"),
    status: "Coming Soon",
    statusVariant: "coming-soon",
    icon: Landmark,
  },
  {
    id: "african-novels",
    title: "African Novels",
    description:
      "Discover literary works, storytelling traditions, and perspectives from Africa and its diasporas.",
    href: routeFor("African Novels"),
    status: "Coming Soon",
    statusVariant: "coming-soon",
    icon: BookOpen,
  },
  {
    id: "languages",
    title: "Languages",
    description:
      "Explore language learning, linguistic heritage, literature, and the richness of African expression.",
    href: routeFor("Languages"),
    status: "Coming Soon",
    statusVariant: "coming-soon",
    icon: Languages,
  },
];
