import { pageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, GitBranch, Globe2, Mail } from "lucide-react";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { contactLinks } from "@/content/socials";
import styles from "./contact.module.css";

export const metadata = pageMetadata("/contact", "Contact", "Professional inquiries and collaboration with Mohamed Zihan.");

const icons = { email: Mail, github: GitBranch, linkedin: BriefcaseBusiness, website: Globe2 };

export default function ContactPage() {
  return (
    <div className={`site-container ${editorial.page}`}>
      <EditorialHeader title="Contact">Professional inquiries and collaboration.</EditorialHeader>
      <div className={styles.layout}>
        <section aria-labelledby="contact-methods">
          <h2 id="contact-methods" className={editorial.sectionTitle}>Get in touch</h2>
          {contactLinks.length ? (
            <ul className={styles.methods} role="list">
              {contactLinks.map(({ kind, href, label, detail }) => {
                const Icon = icons[kind];
                return (
                  <li key={href}>
                    <a href={href} className={styles.method}>
                      <Icon aria-hidden="true" size={20} />
                      <span><strong>{label}</strong><small>{detail}</small></span>
                      <ArrowUpRight aria-hidden="true" size={18} />
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <Card className={styles.empty}>
              <Mail aria-hidden="true" size={24} />
              <p>Verified contact details will be published here when available.</p>
            </Card>
          )}
        </section>
        <section aria-labelledby="background-links">
          <Card className={styles.aside}>
            <h2 id="background-links" className={editorial.sectionTitle}>Professional background</h2>
            <div className={styles.actions}>
              <Link href="/resume" className={buttonVariants({ variant: "outline" })}>View resume <ArrowUpRight aria-hidden="true" /></Link>
              <Link href="/projects" className={buttonVariants({ variant: "outline" })}>View projects <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
