import { employment } from "./experience";
import { projects } from "./projects";

export type SkillContext = "Professional" | "Academic project" | "Personal project" | "Learning";

type SkillCategory = {
  title: string;
  entries: readonly { name: string; contexts: readonly SkillContext[] }[];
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

function category(title: string, names: readonly string[]): SkillCategory {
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
  category("Frontend", ["React", "Next.js", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"]),
  category("Backend", ["Laravel", "Node.js", "Express.js", "Spring Boot", "REST APIs"]),
  category("Mobile", ["React Native"]),
  category("Databases", ["MySQL", "MSSQL", "MongoDB", "PostgreSQL"]),
  category("Cloud and DevOps", ["Jenkins", "CI/CD pipelines", "AWS", "Docker", "Firebase", "Vercel"]),
  category("Blockchain", ["Hyperledger Fabric", "Distributed Ledger Technology", "Smart Contracts"]),
  category("Development tools", ["Git", "GitHub", "VS Code", "Postman", "Insomnia", "ESLint"]),
  category("Currently exploring", ["Artificial Intelligence", "Machine Learning", "AI Engineering"]),
];

export const coreStack = ["Laravel", "PHP", "Next.js", "React", "Java", "Spring Boot", "MySQL"];
