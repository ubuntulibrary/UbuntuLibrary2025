import {
  Atom,
  BookOpen,
  Calculator,
  Clock,
  Dna,
  FileSpreadsheet,
  FlaskConical,
  Globe,
  Landmark,
  LineChart,
  Scale,
  Sigma,
  Sprout,
  TrendingUp,
  Type,
  type LucideIcon,
} from "lucide-react";

export type SubjectStructure = "levels" | "direct";

export type SubjectConfig = {
  slug: string;
  name: string;
  description: string;
  structure: SubjectStructure;
  icon: LucideIcon;
};

export type LevelConfig = {
  slug: string;
  label: string;
  number: string;
};

export const HIGH_SCHOOL_LEVELS: LevelConfig[] = [
  { slug: "sss-1", label: "SSS 1", number: "01" },
  { slug: "sss-2", label: "SSS 2", number: "02" },
  { slug: "sss-3", label: "SSS 3", number: "03" },
];

export const HIGH_SCHOOL_CATALOG_COUNT = 41;
export const HIGH_SCHOOL_CHAPTER_COUNT = 636;

export const highSchoolSubjects: SubjectConfig[] = [
  {
    slug: "history",
    name: "History",
    description: "Dive into key chapters of history and discover the stories that shaped our world.",
    structure: "levels",
    icon: Clock,
  },
  {
    slug: "english-literature",
    name: "English Literature",
    description:
      "Dive into timeless stories, poems, and plays that reveal the beauty and power of language through the ages.",
    structure: "levels",
    icon: BookOpen,
  },
  {
    slug: "economics",
    name: "Economics",
    description:
      "Understand how money, markets, and choices shape societies and influence the world around us.",
    structure: "levels",
    icon: LineChart,
  },
  {
    slug: "civic-education",
    name: "Civic Education",
    description:
      "Understand the rights, duties, and values that build responsible citizens and a stronger society.",
    structure: "direct",
    icon: Scale,
  },
  {
    slug: "english",
    name: "English",
    description: "Build strong communication skills through reading, writing, and the power of language.",
    structure: "levels",
    icon: Type,
  },
  {
    slug: "further-mathematics",
    name: "Further Mathematics",
    description:
      "Dive deeper into advanced mathematical concepts and sharpen your analytical reasoning.",
    structure: "direct",
    icon: Sigma,
  },
  {
    slug: "mathematics",
    name: "Mathematics",
    description:
      "Strengthen your problem-solving skills and explore the logic that shapes numbers and patterns.",
    structure: "levels",
    icon: Calculator,
  },
  {
    slug: "chemistry",
    name: "Chemistry",
    description:
      "Explore the composition of matter, chemical reactions, and the principles that power our physical world.",
    structure: "levels",
    icon: FlaskConical,
  },
  {
    slug: "agricultural-science",
    name: "Agricultural Science",
    description:
      "Discover the science behind farming, food production, and sustainable use of natural resources.",
    structure: "levels",
    icon: Sprout,
  },
  {
    slug: "physics",
    name: "Physics",
    description:
      "Uncover the laws of motion, energy, and forces that explain how the universe works.",
    structure: "levels",
    icon: Atom,
  },
  {
    slug: "biology",
    name: "Biology",
    description:
      "Study living organisms, their structures, and the vital processes that sustain life on Earth.",
    structure: "levels",
    icon: Dna,
  },
  {
    slug: "geography",
    name: "Geography",
    description:
      "Explore the Earth’s landscapes, climates, and human interactions that shape our world.",
    structure: "levels",
    icon: Globe,
  },
  {
    slug: "government",
    name: "Government",
    description:
      "Learn about political systems, leadership, and the structures that guide decision-making in society.",
    structure: "levels",
    icon: Landmark,
  },
  {
    slug: "accounting",
    name: "Accounting",
    description:
      "Master the principles of recording, analyzing, and interpreting financial information for sound decision-making.",
    structure: "levels",
    icon: FileSpreadsheet,
  },
  {
    slug: "commerce",
    name: "Commerce",
    description:
      "Understand trade, business principles, and the flow of goods and services in the modern economy.",
    structure: "levels",
    icon: TrendingUp,
  },
];

export function getSubject(slug: string): SubjectConfig {
  const subject = highSchoolSubjects.find((item) => item.slug === slug);

  if (!subject) {
    throw new Error(`Unknown high school subject: ${slug}`);
  }

  return subject;
}
