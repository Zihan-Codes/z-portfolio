export const githubUsername = "Zihan-Codes";

const email = "zihan.se.dev@gmail.com";
export const githubProfile = `https://github.com/${githubUsername}`;

export const contactLinks = [
  { kind: "email", label: "Email", detail: email, href: `mailto:${email}` },
  { kind: "github", label: "GitHub", detail: githubUsername, href: githubProfile },
  { kind: "linkedin", label: "LinkedIn", detail: "Mohamed Zihan", href: "https://www.linkedin.com/in/mohamed-zihan/" },
] as const;
