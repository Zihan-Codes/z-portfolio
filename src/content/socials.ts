export const githubUsername = "Zihan-Codes";

const email = "zihan.se.dev@gmail.com";
const phone = { display: "+94 77 663 6973", international: "+94776636973" } as const;
const whatsappNumber = "94776636973";
const whatsappMessage = "Hi Zihan! I came across your portfolio and would like to connect.";
export const githubProfile = `https://github.com/${githubUsername}`;

const emailContact = { kind: "email", label: "Email", detail: email, href: `mailto:${email}` } as const;
const phoneContact = { kind: "phone", label: "Phone", detail: phone.display, href: `tel:${phone.international}` } as const;
const whatsappContact = {
  kind: "whatsapp",
  label: "WhatsApp",
  detail: phone.display,
  href: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
} as const;

const githubContact = { kind: "github", label: "GitHub", detail: githubUsername, href: githubProfile } as const;
const linkedinContact = { kind: "linkedin", label: "LinkedIn", detail: "Mohamed Zihan", href: "https://www.linkedin.com/in/mohamed-zihan/" } as const;

export const contactLinks = [emailContact, githubContact, linkedinContact] as const;
export const contactMethods = [emailContact, whatsappContact, phoneContact, linkedinContact, githubContact] as const;
export const quickContactActions = [{ ...phoneContact, label: "Call" }, whatsappContact, emailContact] as const;
