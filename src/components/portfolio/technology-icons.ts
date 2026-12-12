import {
  Blocks, Brain, BrainCircuit, Cable, Cpu, FileCode2, Network, Workflow, type LucideIcon,
} from "lucide-react";
import type { StaticImageData } from "next/image";
import fabricLogo from "../../../public/images/brands/hyperledger-fabric-symbol.svg";
import springBootLogo from "../../../public/images/brands/springboot-green.svg";
import type { TechnologyName } from "@/content/skills";

type ImageMark = {
  kind: "image";
  src: string | StaticImageData;
  monochrome?: boolean;
  lightBackground?: boolean;
};

type ComponentMark = { kind: "component"; Icon: LucideIcon };
type TechnologyMark = ImageMark | ComponentMark;

const imageMark = (src: ImageMark["src"]): ImageMark => ({ kind: "image", src });
const componentMark = (Icon: LucideIcon): ComponentMark => ({ kind: "component", Icon });
const localLogo = (slug: string) => imageMark(`/images/brands/${slug}.svg`);
const devicon = (slug: string) => localLogo(`devicon/${slug}-original`);

const marks = {
  PHP: devicon("php"),
  JavaScript: devicon("javascript"),
  TypeScript: devicon("typescript"),
  Java: devicon("java"),
  Python: devicon("python"),
  C: devicon("c"),
  React: devicon("react"),
  "Next.js": { ...localLogo("nextdotjs"), monochrome: true },
  HTML5: devicon("html5"),
  CSS3: devicon("css3"),
  Bootstrap: devicon("bootstrap"),
  "Tailwind CSS": devicon("tailwindcss"),
  Laravel: devicon("laravel"),
  "Node.js": devicon("nodejs"),
  "Express.js": { ...localLogo("express"), monochrome: true },
  "Spring Boot": imageMark(springBootLogo),
  "REST APIs": componentMark(Cable),
  "React Native": devicon("react"),
  MySQL: devicon("mysql"),
  MSSQL: devicon("microsoftsqlserver"),
  MongoDB: devicon("mongodb"),
  PostgreSQL: devicon("postgresql"),
  Jenkins: devicon("jenkins"),
  "CI/CD pipelines": componentMark(Workflow),
  AWS: { ...localLogo("devicon/amazonwebservices-original-wordmark"), lightBackground: true },
  Docker: devicon("docker"),
  Firebase: devicon("firebase"),
  Vercel: { ...localLogo("vercel"), monochrome: true },
  "Hyperledger Fabric": imageMark(fabricLogo),
  "Distributed Ledger Technology": componentMark(Network),
  "Smart Contracts": componentMark(FileCode2),
  Git: devicon("git"),
  GitHub: { ...localLogo("github"), monochrome: true },
  "VS Code": devicon("vscode"),
  Postman: devicon("postman"),
  Insomnia: { ...localLogo("insomnia"), lightBackground: true },
  ESLint: devicon("eslint"),
  "Artificial Intelligence": componentMark(Brain),
  "Machine Learning": componentMark(BrainCircuit),
  "AI Engineering": componentMark(Cpu),
  Blockchain: componentMark(Blocks),
} satisfies Record<TechnologyName | "Blockchain", TechnologyMark>;

export const technologyIcons: Readonly<Partial<Record<string, TechnologyMark>>> = marks;
