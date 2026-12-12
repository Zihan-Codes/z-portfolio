import { Mail, MessageCircle, Phone } from "lucide-react";
import { contactLinks, type contactMethods } from "@/content/socials";
import { buttonVariants } from "@/components/ui/button";
import { BrandIcon } from "./brand-icon";

export function ContactIcon({ kind, size = 16 }: { kind: (typeof contactMethods)[number]["kind"]; size?: number }) {
  if (kind === "email") return <Mail aria-hidden="true" size={size} />;
  if (kind === "phone") return <Phone aria-hidden="true" size={size} />;
  if (kind === "whatsapp") return <MessageCircle aria-hidden="true" size={size} />;
  return <BrandIcon src={`/images/brands/${kind}.svg`} size={size} />;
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
