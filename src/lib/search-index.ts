import { getPublishedArticles } from "@/lib/journal";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import { employment } from "@/content/experience";
import { contactLinks } from "@/content/socials";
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
  "/experience": `career employment work history ${employment.map(({ employer, title }) => `${employer} ${title}`).join(" ")}`,
  "/projects": "selected work case studies",
  "/stack": "skills tools tech stack",
  "/journal": "writing articles notes",
  "/contact": `get in touch ${contactLinks.map(({ label, detail }) => `${label} ${detail}`).join(" ")}`,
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
    ...skills.flatMap(({ title, entries }) => entries.map(({ name, contexts }) => ({
      id: `technology-${title}-${name}`,
      label: name,
      href: "/stack",
      kind: "Technology" as const,
      keywords: `${title} ${contexts.join(" ")} tech stack`,
    }))),
    ...getPublishedArticles().map(({ slug, title, description, category, tags }) => ({
      id: `article-${slug}`, label: title, href: `/journal/${slug}`, kind: "Article" as const,
      keywords: `${description} ${category} ${tags.join(" ")}`,
    })),
    ...(["light", "dark", "system"] as const).map((theme) => ({
      id: `theme-${theme}`, label: `Use ${theme} theme`, kind: "Action" as const, theme,
      keywords: "appearance color mode",
    })),
  ];
}
