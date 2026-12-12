type SkillContext = "Professional" | "Portfolio project" | "Learning";

type SkillCategory = {
  title: string;
  entries: readonly { name: string; context: SkillContext }[];
};

const portfolio = {
  next: "Next.js",
  react: "React",
  typescript: "TypeScript",
  tailwind: "Tailwind CSS",
  eslint: "ESLint",
} as const;

export const portfolioStack = [portfolio.next, portfolio.react, portfolio.typescript, portfolio.tailwind];

export const learning = {
  topic: "Artificial intelligence",
  description: "Exploring where AI and software engineering meet.",
} as const;

export const skills: readonly SkillCategory[] = [
  {
    title: "Frontend",
    entries: [portfolio.next, portfolio.react, portfolio.tailwind].map((name) => ({ name, context: "Portfolio project" })),
  },
  { title: "Backend", entries: [] },
  { title: "Databases", entries: [] },
  { title: "Infrastructure", entries: [] },
  {
    title: "Development tools",
    entries: [portfolio.typescript, portfolio.eslint].map((name) => ({ name, context: "Portfolio project" })),
  },
  { title: "Currently learning", entries: [{ name: learning.topic, context: "Learning" }] },
];
