import { articles } from "@/content/journal";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import { links, recruiter, resume } from "./navigation";

export type SearchResult = {
  id: string;
  label: string;
  keywords?: string;
} & (
  | { kind: "Page" | "Project" | "Technology" | "Article"; href: string }
  | { kind: "Action"; theme: "light" | "dark" | "system" }
);

const pageKeywords: Record<string, string> = {
  "/about": "profile biography",
  "/experience": "career employment work history",
  "/projects": "selected work case studies",
  "/stack": "skills tools tech stack",
  "/journal": "writing articles notes",
  "/contact": "get in touch email",
  "/resume": "cv curriculum vitae print download",
  "/recruiter": "hiring candidate professional summary",
};

export function buildSearchIndex(): SearchResult[] {
  return [
    ...[...links, resume, recruiter].map(({ href, label }) => ({
      id: href, label, href, kind: "Page" as const, keywords: pageKeywords[href],
    })),
    ...projects.map(({ slug, title, description, technologies, category }) => ({
      id: `project-${slug}`,
      label: title,
      href: `/projects/${slug}`,
      kind: "Project" as const,
      keywords: [description, category, ...(technologies ?? [])].filter(Boolean).join(" "),
    })),
    ...skills.flatMap(({ title, entries }) => entries.map(({ name, context }) => ({
      id: `technology-${title}-${name}`,
      label: name,
      href: "/stack",
      kind: "Technology" as const,
      keywords: `${title} ${context} tech stack`,
    }))),
    ...articles.map(({ slug, title, description, category }) => ({
      id: `article-${slug}`, label: title, href: `/journal/${slug}`, kind: "Article" as const,
      keywords: `${description} ${category}`,
    })),
    ...(["light", "dark", "system"] as const).map((theme) => ({
      id: `theme-${theme}`, label: `Use ${theme} theme`, kind: "Action" as const, theme,
      keywords: "appearance color mode",
    })),
  ];
}
