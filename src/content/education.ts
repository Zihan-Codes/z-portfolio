import type { OrganizationLogoData } from "@/components/portfolio/organization-logo";

export const universityOfMoratuwa = {
  name: "University of Moratuwa",
  logo: { initials: "UoM", image: { src: "/images/education/uom.png", width: 306, height: 325 } },
} satisfies { name: string; logo: OrganizationLogoData };

type Qualification = {
  name: string;
  institution: string;
  status?: string;
  period?: string;
  details?: readonly string[];
};

export const undergraduate = {
  name: "BSc (Hons) in Information Technology",
  institution: universityOfMoratuwa.name,
  status: "Completed",
  period: "2020–2024",
  details: ["GPA 3.0"],
} satisfies Qualification;

export const upcoming = {
  name: "MSc in Artificial Intelligence",
  institution: undergraduate.institution,
  status: "Selected for admission",
  period: "January 2027 intake",
} satisfies Qualification;

export const higherEducation = [upcoming, undergraduate];

export const education: readonly Qualification[] = [
  ...higherEducation,
  {
    name: "GCE Advanced Level",
    institution: "Kekunagolla National School, Kurunegala",
    period: "Physical Science stream",
    details: ["Combined Mathematics A", "Chemistry A", "Physics B", "Z-score 1.5515"],
  },
];
