import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactIcon } from "@/components/portfolio/contact-links";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { buttonVariants } from "@/components/ui/button";
import { contactMethods } from "@/content/socials";
import { pageMetadata } from "@/lib/site-metadata";
import styles from "./contact.module.css";

export const metadata = pageMetadata("/contact", "Contact", "Professional inquiries and collaboration with Mohamed Zihan.");

export default function ContactPage() {
  return (
    <div className={`site-container ${editorial.page}`}>
      <EditorialHeader title="Contact">Let&apos;s connect and explore opportunities to work together.</EditorialHeader>
      <section className={styles.intro} aria-labelledby="contact-intro">
        <h2 id="contact-intro" className={editorial.sectionTitle}>Let&apos;s start a conversation.</h2>
        <p className={editorial.muted}>
          Feel free to reach out for professional opportunities, software development projects, technical discussions or collaborations.
        </p>
      </section>
      <ul className={styles.methods} aria-label="Contact methods" role="list">
        {contactMethods.map(({ kind, href, label, detail }) => (
          <li key={href}>
            <a href={href} className={styles.method}>
              <span className={styles.icon}><ContactIcon kind={kind} size={20} /></span>
              <span className={styles.copy}><strong>{label}</strong><small>{detail}</small></span>
              <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </li>
        ))}
      </ul>
      <div className={styles.actions}>
        <Link href="/resume" className={buttonVariants({ variant: "outline" })}>View resume <ArrowUpRight aria-hidden="true" /></Link>
        <Link href="/projects" className={buttonVariants({ variant: "outline" })}>View projects <ArrowUpRight aria-hidden="true" /></Link>
      </div>
    </div>
  );
}
