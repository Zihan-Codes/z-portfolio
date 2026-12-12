type ContactLink = { label: string; detail: string } & (
  | { kind: "email"; href: `mailto:${string}` }
  | { kind: "linkedin"; href: `https://www.linkedin.com/${string}` }
  | { kind: "github"; href: `https://github.com/${string}` }
  | { kind: "website"; href: `https://${string}` }
);

export const contactLinks: readonly ContactLink[] = [];
