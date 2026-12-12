import type { ArchitectureGraph } from "./architecture";

export const projectCategories = {
  professional: "Professional",
  personal: "Personal",
  academic: "Academic",
  "ai-research": "AI and Research",
} as const;

export type ProjectCategory = keyof typeof projectCategories;

export type ProjectImage = {
  src: `/images/${string}`;
  alt: string;
};

type CaseStudy = {
  problem?: readonly string[];
  contribution?: readonly string[];
  architecture?: { description: readonly string[]; diagram?: ProjectImage; graph?: ArchitectureGraph };
  challenges?: readonly { challenge: string; response: string }[];
  implementation?: readonly string[];
  screenshots?: readonly (ProjectImage & { caption?: string })[];
  outcomes?: readonly string[];
  lessons?: readonly string[];
};

type ProjectRecord = {
  slug: string;
  title: string;
  description: string;
  overview: readonly string[];
  technologies?: readonly string[];
  preview?: ProjectImage;
  illustration?: "security" | "diary";
  caseStudy?: CaseStudy;
  links?: readonly { label: string; href: `https://${string}` }[];
} & (
  | {
    category: "professional";
    teamCredit: string;
    caseStudy: CaseStudy & { contribution: readonly [string, ...string[]] };
  }
  | { category?: Exclude<ProjectCategory, "professional">; teamCredit?: never }
);

export const featuredProject: ProjectRecord = {
  slug: "hospital-management-security-system",
  title: "Hospital Management Security System",
  description: "A project exploring security in the context of hospital management systems.",
  overview: ["This project focuses on the intersection of hospital management and information security."],
  illustration: "security",
};

export const projects: readonly ProjectRecord[] = [
  featuredProject,
  {
    slug: "companion-and-diary-mobile-app",
    title: "Companion and Diary Mobile App",
    description: "A mobile project centred on companionship and keeping a diary.",
    overview: ["This project explores companion and diary concepts in a mobile app."],
    illustration: "diary",
  },
];

export function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
