import { BookOpen, Compass, Landmark, Languages, type LucideIcon } from "lucide-react";
import { globalNavigation } from "@/app/components/navigation";

function routeFor(label: string): string {
  const item = globalNavigation.find((navigationItem) => navigationItem.label === label);

  if (!item) {
    throw new Error(`Missing navigation destination: ${label}`);
  }

  return item.href;
}

export type UpcomingCollectionId = "philosophy" | "politics" | "novels" | "languages";

export type UpcomingCollection = {
  id: UpcomingCollectionId;
  title: string;
  eyebrow: string;
  heading: string;
  description: string;
  supportingMessage: string;
  href: string;
  icon: LucideIcon;
  metadataDescription: string;
};

export const homeHref = routeFor("Home");
export const availableCollectionHref = routeFor("High School");

export const upcomingCollections: Record<UpcomingCollectionId, UpcomingCollection> = {
  philosophy: {
    id: "philosophy",
    title: "Philosophy",
    eyebrow: "THE WORLD OF IDEAS",
    heading: "Explore the Power of Thought",
    description:
      "Discover philosophical ideas, ethical questions, intellectual traditions, and the thinkers who have shaped human understanding, with particular attention to Africa's rich philosophical heritage.",
    supportingMessage:
      "Our Philosophy collection is being prepared. More opportunities to explore ideas, reasoning, ethics, and intellectual traditions will be introduced here in the future.",
    href: routeFor("Philosophy"),
    icon: Compass,
    metadataDescription:
      "A forthcoming Philosophy collection on Pan-African Library, focused on ideas, ethics, intellectual traditions, and Africa's philosophical heritage.",
  },
  politics: {
    id: "politics",
    title: "Politics",
    eyebrow: "GOVERNANCE & PUBLIC LIFE",
    heading: "Understand Power, Governance, and Society",
    description:
      "Explore political ideas, governance systems, institutions, leadership, and the forces that shape societies across Africa and the wider world.",
    supportingMessage:
      "Our Politics collection is being prepared as a space for learning about political thought, institutions, governance, and civic understanding.",
    href: routeFor("Politics"),
    icon: Landmark,
    metadataDescription:
      "A forthcoming Politics collection on Pan-African Library, focused on political thought, governance systems, institutions, leadership, and public life.",
  },
  novels: {
    id: "novels",
    title: "African Novels",
    eyebrow: "AFRICAN LITERATURE & STORYTELLING",
    heading: "Discover Africa Through Stories",
    description:
      "Explore the richness of African storytelling, literary imagination, cultural experiences, and the voices that illuminate life across the continent and its diasporas.",
    supportingMessage:
      "Our African Novels collection is being prepared to celebrate literary exploration, storytelling, and the diversity of African perspectives.",
    href: routeFor("African Novels"),
    icon: BookOpen,
    metadataDescription:
      "A forthcoming African Novels collection on Pan-African Library, focused on storytelling, literary imagination, cultural experience, and African voices.",
  },
  languages: {
    id: "languages",
    title: "Languages",
    eyebrow: "LANGUAGE & CULTURAL HERITAGE",
    heading: "Discover the Languages That Connect Us",
    description:
      "Explore language, expression, linguistic diversity, and the cultural knowledge carried through African languages and other languages of the world.",
    supportingMessage:
      "Our Languages collection is being prepared as a space for discovering linguistic heritage, communication, and language learning.",
    href: routeFor("Languages"),
    icon: Languages,
    metadataDescription:
      "A forthcoming Languages collection on Pan-African Library, focused on linguistic diversity, cultural heritage, expression, and language learning.",
  },
};
