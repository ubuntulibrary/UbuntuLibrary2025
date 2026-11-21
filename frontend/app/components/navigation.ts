export const APP_NAME = "Pan-African Library";

export const APP_TAGLINE = "African knowledge, academic excellence";

export const APP_DESCRIPTION =
  "Explore African knowledge, educational resources, literature, philosophy, languages, and academic learning through Pan-African Library.";

export type NavigationItem = {
  label: string;
  href: string;
};

export const globalNavigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "High School", href: "/high-school" },
  { label: "Philosophy", href: "/philosophy" },
  { label: "Politics", href: "/politics" },
  { label: "African Novels", href: "/novels" },
  { label: "Languages", href: "/languages" },
];
