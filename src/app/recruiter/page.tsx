import { pageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { education } from "@/content/education";
import { currentEmployment, previousEmployment } from "@/content/experience";
import { personal } from "@/content/personal";
import { projects } from "@/content/projects";
import { portfolioStack } from "@/content/skills";
import { contactLinks } from "@/content/socials";
import styles from "./recruiter.module.css";

export const metadata = pageMetadata("/recruiter", "Recruiter overview", `Experience, education and selected work from ${personal.name}, ${personal.role}.`);

export default function RecruiterPage() {
  return (
    <div className={`site-container ${editorial.page}`}>
      <EditorialHeader title={personal.name}>{personal.role} · {personal.location}</EditorialHeader>
      <div className={styles.actions}>
        <Link href="/resume" className={buttonVariants()}>View resume <ArrowUpRight aria-hidden="true" /></Link>
        <Link href="/contact" className={buttonVariants({ variant: "outline" })}>Contact <ArrowUpRight aria-hidden="true" /></Link>
      </div>
      <div className={styles.grid}>
        <Card className={styles.card}>
          <h2 className={editorial.sectionTitle}>Experience</h2>
          {currentEmployment.employer && <p>{personal.role} · {currentEmployment.employer}</p>}
          <ul className={styles.records} role="list">
            {previousEmployment.map(({ organization, arrangement, title, dates }) => (
              <li key={organization}><strong>{organization}</strong><p className={editorial.muted}>{title ?? arrangement}{dates && ` · ${dates}`}</p></li>
            ))}
          </ul>
        </Card>
        <Card className={`${styles.card} ${styles.education}`}>
          <h2 className={editorial.sectionTitle}>Education</h2>
          <div><strong>{education.degree}</strong><p>{education.university}</p><p>{education.startYear}–{education.endYear}</p></div>
        </Card>
        <Card className={styles.card}>
          <h2 className={editorial.sectionTitle}>Selected work</h2>
          <ul className={styles.records} role="list">
            {projects.slice(0, 2).map(({ slug, title, description }) => (
              <li key={slug}>
                <Link href={`/projects/${slug}`} className={styles.project}>{title} <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <p className={editorial.muted}>{description}</p>
              </li>
            ))}
          </ul>
        </Card>
        <Card className={styles.card}>
          <h2 className={editorial.sectionTitle}>Portfolio stack</h2>
          <ul className={styles.tags} role="list">{portfolioStack.map((name) => <li key={name}>{name}</li>)}</ul>
          {!!contactLinks.length && <ul className={styles.records} role="list">{contactLinks.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}</ul>}
        </Card>
      </div>
    </div>
  );
}
