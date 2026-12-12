export const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/stack", label: "Stack" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
] as const;

export const resume = { href: "/resume", label: "Resume" } as const;
export const recruiter = { href: "/recruiter", label: "Recruiter overview" } as const;
export const moreLinks = [links[4], links[5], resume, links[6], recruiter];
