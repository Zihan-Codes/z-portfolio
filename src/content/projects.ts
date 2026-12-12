import type { ArchitectureGraph } from "./architecture";
import { exduEmployment } from "./experience";

export const projectCategories = {
  professional: "Professional",
  freelance: "Freelance",
  personal: "Personal",
  academic: "Academic",
  research: "Research",
  ai: "AI",
} as const;

export type ProjectCategory = keyof typeof projectCategories;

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
  organization?: string;
  technologies: readonly string[];
  cover?: ProjectImage;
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
  organization: exduEmployment.employer,
  category: "freelance",
  published: true,
  description: "A secure full-stack healthcare application for managing medical files, patient records and hospital workflows.",
  technologies: ["MongoDB", "Express.js", "React", "Node.js"],
  cover: {
    src: "/images/projects/covers/healthcare-erp.svg",
    alt: "Patient records and a padlock beside a security shield.",
  },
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
    cover: {
      src: "/images/projects/covers/employee-shifts.svg",
      alt: "Employee rows with coloured shift blocks across a weekly calendar.",
    },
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
    cover: {
      src: "/images/projects/covers/hospital-platform.svg",
      alt: "A hospital linked to patient records and administrative folders.",
    },
  },
  {
    slug: "blockchain-inventory-management-system",
    title: "Blockchain-Enabled Inventory Management System",
    category: "research",
    published: true,
    description: "A full-stack inventory and supply chain platform designed to support immutable tracking and financing transparency for perishable goods.",
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "Hyperledger Fabric", "Blockchain"],
    cover: {
      src: "/images/projects/covers/blockchain-inventory.svg",
      alt: "Connected ledger blocks above inventory packages.",
    },
  },
  {
    slug: "companion",
    title: "Companion — Corporate Vehicle Booking System",
    category: "academic",
    published: true,
    description: "A unified web and mobile transportation management platform for employee vehicle requests and fleet scheduling.",
    technologies: ["React", "React Native", "Laravel", "MySQL"],
    cover: {
      src: "/images/projects/covers/companion-vehicle-booking.svg",
      alt: "A vehicle over a route map with location markers.",
    },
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
    cover: {
      src: "/images/projects/covers/business-transactions.svg",
      alt: "Transaction documents linked to payment and reporting symbols.",
    },
  },
  {
    slug: "diary-mobile-app",
    title: "Diary Mobile App",
    proposedCategory: "personal",
    published: true,
    description: "A mobile application for recording personal memories, daily activities and thoughts.",
    technologies: ["React Native", "Laravel", "MySQL"],
    cover: {
      src: "/images/projects/covers/diary-mobile-app.svg",
      alt: "A smartphone with journal pages and handwritten notes.",
    },
  },
];

export const projects = projectRecords.filter(({ published }) => published);
export const featuredProject = enterpriseProject.published ? enterpriseProject : healthcareProject;
export const legacyProjectSlug = { from: "companion-and-diary-mobile-app", to: "companion" } as const;

export function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
