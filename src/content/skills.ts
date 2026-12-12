import { employment } from "./experience";
import { projects } from "./projects";

export type SkillContext = "Professional" | "Academic project" | "Personal project" | "Learning";

type SkillCategory<Title extends string, Name extends string> = {
  title: Title;
  entries: readonly { name: Name; contexts: readonly SkillContext[] }[];
};

export const portfolioStack = ["Next.js", "React", "TypeScript", "Tailwind CSS"];

export const learning = {
  topic: "Artificial intelligence",
  description: "Exploring practical applications of AI in software and real-world problem-solving.",
} as const;

const professional = new Set(employment.flatMap(({ technologies }) => technologies ?? []));
professional.add("CI/CD pipelines");

const academic = new Set(projects
  .filter(({ category }) => category === "academic" || category === "research")
  .flatMap(({ technologies }) => technologies));

const personal = new Set(portfolioStack.concat("ESLint"));

function category<Title extends string, Name extends string>(title: Title, names: readonly Name[]): SkillCategory<Title, Name> {
  return {
    title,
    entries: names.map((name) => {
      const contexts: SkillContext[] = [];
      if (professional.has(name)) contexts.push("Professional");
      if (academic.has(name)) contexts.push("Academic project");
      if (personal.has(name)) contexts.push("Personal project");
      if (title === "Currently exploring") contexts.push("Learning");
      return { name, contexts };
    }),
  };
}

export const skills = [
  category("Programming languages", ["PHP", "JavaScript", "TypeScript", "Java", "Python", "C"]),
  category("Frontend & Mobile", ["React", "Next.js", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS", "React Native"]),
  category("Backend", ["Laravel", "Node.js", "Express.js", "Spring Boot", "REST APIs"]),
  category("Databases", ["MySQL", "MSSQL", "MongoDB", "PostgreSQL"]),
  category("Blockchain", ["Hyperledger Fabric", "Distributed Ledger Technology", "Smart Contracts"]),
  category("Cloud and DevOps", ["Jenkins", "CI/CD pipelines", "AWS", "Docker", "Firebase", "Vercel"]),
  category("Development tools", ["Git", "GitHub", "VS Code", "Postman", "Insomnia", "ESLint"]),
  category("Currently exploring", ["Artificial Intelligence", "Machine Learning", "AI Engineering"]),
];

export type TechnologyName = (typeof skills)[number]["entries"][number]["name"];

export const coreStack = ["Laravel", "PHP", "Next.js", "React", "Java", "Spring Boot", "MySQL"] satisfies readonly TechnologyName[];
export const homepageCoreStack = [...coreStack, "Node.js"] satisfies readonly TechnologyName[];
