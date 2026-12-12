type Employment = {
  organization: string;
  arrangement: string;
  title?: string;
  dates?: string;
  responsibilities?: readonly string[];
  contributions?: readonly string[];
  achievements?: readonly string[];
  technologies?: readonly string[];
};

export const currentEmployment: { employer?: string } = {};

export const previousEmployment: readonly Employment[] = [
  { organization: "ICT Agency of Sri Lanka", arrangement: "Internship" },
  { organization: "ExDu Consultants", arrangement: "Part-time employment" },
];
