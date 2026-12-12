import type { ArchitectureGraph } from "./architecture";

export const projectCategories = {
  professional: "Professional",
  freelance: "Freelance",
  personal: "Personal",
  academic: "Academic",
  research: "Research",
  ai: "AI",
} as const;

export type ProjectCategory = keyof typeof projectCategories;
export type ProjectIllustration = "security" | "diary" | "schedule" | "hospital" | "inventory" | "vehicle" | "payments" | "enterprise";

export type ProjectImage = {
  src: `/images/projects/${string}`;
  alt: string;
};

type CaseStudy = {
  problem?: readonly string[];
  contribution?: readonly string[];
  architecture?: { description: readonly string[]; diagram?: ProjectImage; graph?: ArchitectureGraph };
  challenges?: readonly { challenge: string; response: string }[];
  implementation?: readonly string[];
  sections?: readonly { title: string; items: readonly string[] }[];
  screenshots?: readonly (ProjectImage & { caption?: string })[];
  outcomes?: readonly string[];
  lessons?: readonly string[];
};

type ProjectRecord = {
  slug: string;
  title: string;
  description: string;
  overview?: readonly string[];
  technologies: readonly string[];
  preview?: ProjectImage;
  illustration: ProjectIllustration;
  published: boolean;
  proposedCategory?: ProjectCategory;
  caseStudy?: CaseStudy;
  links?: readonly { label: string; href: `https://${string}` }[];
} & (
  | {
    category: "professional";
    teamCredit: string;
    caseStudy: CaseStudy & { contribution: readonly [string, ...string[]] };
  }
  | { category?: Exclude<ProjectCategory, "professional">; teamCredit?: string }
);

const enterpriseProject: ProjectRecord = {
  slug: "enterprise-workforce-management-platform",
  title: "Enterprise Workforce Management Platform",
  category: "professional",
  published: false,
  description: "Engineering contributions to enterprise workforce management software covering employee scheduling, backend APIs, attendance synchronization, payroll integrations and business process automation.",
  technologies: ["Laravel", "PHP", "Next.js", "React", "MySQL", "REST APIs"],
  illustration: "enterprise",
  teamCredit: "Contributions delivered as part of an enterprise software engineering team.",
  caseStudy: {
    contribution: ["Contributed to workforce management features and backend APIs alongside other engineers."],
    sections: [
      { title: "Scheduling", items: ["Contributed to employee scheduling features."] },
      { title: "Third-party integrations", items: ["Worked on payroll integrations."] },
      { title: "Attendance", items: ["Worked on attendance synchronization."] },
      { title: "Business rules", items: ["Contributed to business process automation."] },
      { title: "Reporting", items: [] },
    ],
  },
};

const healthcareProject: ProjectRecord = {
  slug: "hospital-management-security-system",
  title: "Healthcare ERP & Secure Records System",
  category: "freelance",
  published: true,
  description: "A secure full-stack healthcare application for managing medical files, patient records and hospital workflows.",
  technologies: ["MongoDB", "Express.js", "React", "Node.js"],
  illustration: "security",
  caseStudy: {
    sections: [{
      title: "Records and access controls",
      items: [
        "The application supports medical records management and role-based access for doctors and nurses.",
        "It requires two-factor authentication and supports encrypted data sharing.",
      ],
    }],
  },
};

const projectRecords: readonly ProjectRecord[] = [
  enterpriseProject,
  healthcareProject,
  {
    slug: "employee-shift-scheduler",
    title: "Employee Shift Scheduler",
    proposedCategory: "personal",
    published: true,
    description: "A full-stack scheduling application that lets managers create employee shifts and view weekly rosters.",
    technologies: ["Java", "Spring Boot", "React", "MySQL"],
    illustration: "schedule",
    caseStudy: {
      sections: [{
        title: "Shift validation",
        items: ["The backend checks for overlapping shifts to prevent double-booking, including shifts that cross midnight."],
      }],
    },
  },
  {
    slug: "hospital-management-platform",
    title: "Hospital Management Platform",
    category: "academic",
    published: true,
    description: "An enterprise application development project supporting hospital administration, patient admission tracking and medical record management.",
    technologies: ["Java", "Spring Boot", "React", "MySQL"],
    illustration: "hospital",
  },
  {
    slug: "blockchain-inventory-management-system",
    title: "Blockchain-Enabled Inventory Management System",
    category: "research",
    published: true,
    description: "A full-stack inventory and supply chain platform designed to support immutable tracking and financing transparency for perishable goods.",
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "Hyperledger Fabric", "Blockchain"],
    illustration: "inventory",
  },
  {
    slug: "companion",
    title: "Companion — Corporate Vehicle Booking System",
    category: "academic",
    published: true,
    description: "A unified web and mobile transportation management platform for employee vehicle requests and fleet scheduling.",
    technologies: ["React", "React Native", "Laravel", "MySQL"],
    illustration: "vehicle",
    teamCredit: "Academic group project",
    caseStudy: {
      sections: [{
        title: "Booking workflows",
        items: ["The platform supports vehicle requests, transportation scheduling and booking across web and mobile."],
      }],
    },
  },
  {
    slug: "advanced-business-transaction-management-system",
    title: "Advanced Business Transaction Management System",
    published: true,
    description: "A transaction management solution designed to automate client communication workflows and centralize payment reporting.",
    technologies: ["MongoDB", "Express.js", "React", "Node.js"],
    illustration: "payments",
  },
  {
    slug: "diary-mobile-app",
    title: "Diary Mobile App",
    proposedCategory: "personal",
    published: true,
    description: "A mobile application for recording personal memories, daily activities and thoughts.",
    technologies: ["React Native", "Laravel", "MySQL"],
    illustration: "diary",
  },
];

export const projects = projectRecords.filter(({ published }) => published);
export const featuredProject = enterpriseProject.published ? enterpriseProject : healthcareProject;
export const legacyProjectSlug = { from: "companion-and-diary-mobile-app", to: "companion" } as const;

export function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
