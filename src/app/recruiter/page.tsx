import { pageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ResumeDownload } from "@/components/portfolio/resume-download";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { higherEducation } from "@/content/education";
import { employment, employmentPeriod } from "@/content/experience";
import { personal } from "@/content/personal";
import { projects } from "@/content/projects";
import { coreStack } from "@/content/skills";
import { contactLinks } from "@/content/socials";
import styles from "./recruiter.module.css";

export const metadata = pageMetadata("/recruiter", "Recruiter overview", `Experience, education and selected work from ${personal.name}, ${personal.role}.`);

export default function RecruiterPage() {
  return (
    <div className={`site-container ${editorial.page}`}>
      <EditorialHeader title={personal.name}>{personal.role} · {personal.location} · {personal.workArrangement}</EditorialHeader>
      <div className={styles.actions}>
        <ResumeDownload />
        <Link href="/resume" className={buttonVariants({ variant: "outline" })}>View resume <ArrowUpRight aria-hidden="true" /></Link>
        <Link href="/contact" className={buttonVariants({ variant: "outline" })}>Contact <ArrowUpRight aria-hidden="true" /></Link>
      </div>
      <div className={styles.grid}>
        <Card className={styles.card}>
          <h2 className={editorial.sectionTitle}>Experience</h2>
          <ul className={styles.records} role="list">
            {employment.map((role) => (
              <li key={role.employer}>
                <strong>{role.employer}</strong>
                <p className={editorial.muted}>{[role.title, employmentPeriod(role), role.arrangement].filter(Boolean).join(" · ")}</p>
              </li>
            ))}
          </ul>
        </Card>
        <Card className={`${styles.card} ${styles.education}`}>
          <h2 className={editorial.sectionTitle}>Education</h2>
          {higherEducation.map(({ name, institution, status, period }) => (
            <div key={name}><strong>{name}</strong><p>{institution}</p><p>{status} · {period}</p></div>
          ))}
        </Card>
        <Card className={styles.card}>
          <h2 className={editorial.sectionTitle}>Selected work</h2>
          <ul className={styles.records} role="list">
            {projects.slice(0, 2).map(({ slug, title, description, organization }) => (
              <li key={slug}>
                <Link href={`/projects/${slug}`} className={styles.project}>{title} <ArrowUpRight size={16} aria-hidden="true" /></Link>
                {organization && <p className={editorial.muted}>{organization}</p>}
                <p className={editorial.muted}>{description}</p>
              </li>
            ))}
          </ul>
        </Card>
        <Card className={styles.card}>
          <h2 className={editorial.sectionTitle}>Core technologies</h2>
          <ul className={styles.tags} role="list">{coreStack.map((name) => <li key={name}>{name}</li>)}</ul>
          {!!contactLinks.length && <ul className={styles.records} role="list">{contactLinks.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}</ul>}
        </Card>
      </div>
    </div>
  );
}
