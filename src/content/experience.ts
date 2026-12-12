import { personal } from "./personal";

type EmploymentMonth = `${number}-${number}`;

export type Employment = {
  employer: string;
  title: string;
  arrangement?: string;
  location?: string;
  description?: string;
  responsibilities?: readonly string[];
  achievements?: readonly string[];
  technologies?: readonly string[];
} & (
  | { startDate: EmploymentMonth; endDate: EmploymentMonth | "present" }
  | { startDate?: never; endDate?: never }
);

export const currentEmployment: Employment = {
  employer: "Iconblocks Inc.",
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

export const previousEmployment: readonly Employment[] = [
  {
    employer: "IgniterSpace",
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
  {
    employer: "ExDu Consultants",
    title: "Full Stack Developer",
    arrangement: "Part-time",
    description: "Full-stack web application development and freelance client projects.",
  },
];

export const employment = [currentEmployment, ...previousEmployment];

const monthFormat = new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" });

export function employmentPeriod({ startDate, endDate }: Employment) {
  if (!startDate) return undefined;
  const format = (date: EmploymentMonth) => monthFormat.format(new Date(`${date}-01T00:00:00Z`));
  return `${format(startDate)} – ${endDate === "present" ? "Present" : format(endDate)}`;
}
