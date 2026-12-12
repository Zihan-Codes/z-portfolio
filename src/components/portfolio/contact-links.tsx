import { Mail } from "lucide-react";
import { contactLinks } from "@/content/socials";
import { buttonVariants } from "@/components/ui/button";
import { BrandIcon } from "./brand-icon";

export function ContactIcon({ kind, size = 16 }: { kind: (typeof contactLinks)[number]["kind"]; size?: number }) {
  return kind === "email" ? <Mail aria-hidden="true" size={size} /> : <BrandIcon slug={kind} size={size} />;
}

export function ContactLinks({ className }: { className?: string }) {
  return (
    <ul className={className} aria-label="Contact links" role="list">
      {contactLinks.map(({ kind, href, label }) => (
        <li key={href}>
          <a href={href} className={buttonVariants({ variant: "ghost" })}>
            <ContactIcon kind={kind} /> {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
