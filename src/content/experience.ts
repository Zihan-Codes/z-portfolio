import type { OrganizationLogoData } from "@/components/portfolio/organization-logo";
import { personal } from "./personal";

type EmploymentMonth = `${number}-${number}`;

export type Employment = {
  employer: string;
  logo: OrganizationLogoData;
  title: string;
  arrangement?: string;
  location?: string;
  description?: string;
  responsibilities?: readonly string[];
  achievements?: readonly string[];
  technologies?: readonly string[];
  researchSkills?: readonly string[];
} & (
  | { startDate: EmploymentMonth; endDate: EmploymentMonth | "present" }
  | { startDate?: never; endDate?: never }
);

export const currentEmployment: Employment = {
  employer: "Iconblocks Inc.",
  logo: { initials: "IB", image: { src: "/images/companies/iconblocks.png", width: 243, height: 92 } },
  title: personal.role,
  startDate: "2024-07",
  endDate: "present",
  arrangement: personal.workArrangement,
  location: "New York, USA",
  description: "Enterprise software development with a focus on backend systems, API integrations and production operations.",
  responsibilities: [
    "Develop full-stack enterprise application features, primarily using Laravel and Next.js.",
    "Design and maintain production REST APIs and work with Node.js services.",
    "Fix bugs and implement enhancements in a Java Spring Boot interview service that supports HR onboarding.",
    "Integrate third-party payroll, tax credit and business management systems.",
    "Diagnose production issues using application logs and MySQL performance information, and optimize slow queries.",
    "Maintain Jenkins CI/CD pipelines and support deployments.",
    "Lead features from requirements analysis through delivery, including breaking down requirements and delegating development tasks.",
    "Train interns and new engineers on application architecture, database schemas and business workflows.",
  ],
  technologies: ["PHP", "Laravel", "Next.js", "React", "JavaScript", "TypeScript", "Node.js", "Java", "Spring Boot", "MySQL", "REST APIs", "Jenkins", "Git"],
};

export const exduEmployment = {
  employer: "ExDu Consultants",
  logo: { initials: "ED" },
  title: "Software Developer & Research Associate",
  arrangement: "Part-time",
  startDate: "2023-07",
  endDate: "2024-07",
  description: "Worked on freelance software development and research-related assignments while completing my final year at the University of Moratuwa.",
  responsibilities: [
    "Developed a secure healthcare application using the MERN stack, incorporating role-based access control and two-factor authentication.",
    "Designed and developed small-scale PHP-based applications according to project requirements.",
    "Reviewed academic literature, analyzed research publications and synthesized findings.",
    "Developed skills in technical writing, literature evaluation and structured documentation.",
  ],
  technologies: ["MongoDB", "Express.js", "React", "Node.js", "PHP"],
  researchSkills: ["Literature review", "Academic research", "Research paper analysis", "Technical writing"],
} satisfies Employment;

const pastRoles: readonly Employment[] = [
  {
    employer: "IgniterSpace",
    logo: { initials: "IS", image: { src: "/images/companies/igniterspace.jfif", width: 200, height: 200 } },
    title: "Technical Instructor",
    startDate: "2023-02",
    endDate: "2024-08",
    responsibilities: [
      "Taught STEM programmes covering foundational programming, hardware integration and robotics.",
      "Conducted interactive workshops on programming logic, electronics and technical problem-solving.",
      "Mentored students as they designed, developed and presented technology prototypes.",
    ],
  },
  {
    employer: "ICT Agency of Sri Lanka (ICTA)",
    logo: { initials: "ICTA", image: { src: "/images/companies/icta.jfif", width: 407, height: 220 } },
    title: "Software Engineer Intern",
    arrangement: "Internship",
    startDate: "2023-01",
    endDate: "2023-07",
    responsibilities: [
      "Developed full-stack enterprise features for the SLDHA application using Laravel, PHP and MySQL.",
      "Participated in Agile development cycles, daily standups and cross-functional sprints.",
      "Conducted testing, bug fixing and backend maintenance.",
    ],
    technologies: ["PHP", "Laravel", "MySQL"],
  },
  exduEmployment,
];

export const previousEmployment = pastRoles.toSorted((left, right) =>
  (right.endDate ?? "").localeCompare(left.endDate ?? "") ||
  (right.startDate ?? "").localeCompare(left.startDate ?? "")
);

export const employment = [currentEmployment, ...previousEmployment];

const monthFormat = new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" });

export function employmentPeriod({ startDate, endDate }: Employment) {
  if (!startDate) return undefined;
  const format = (date: EmploymentMonth) => monthFormat.format(new Date(`${date}-01T00:00:00Z`));
  return `${format(startDate)} – ${endDate === "present" ? "Present" : format(endDate)}`;
}
