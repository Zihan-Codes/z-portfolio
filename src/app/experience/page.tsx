import { BriefcaseBusiness, CalendarDays, ChevronDown } from "lucide-react";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { Card } from "@/components/ui/card";
import { currentEmployment, employmentPeriod, previousEmployment, type Employment } from "@/content/experience";
import { pageMetadata } from "@/lib/site-metadata";
import styles from "./experience.module.css";

export const metadata = pageMetadata("/experience", "Experience", "Mohamed Zihan’s software engineering, enterprise development and technical education experience.");

function Role({ role }: { role: Employment }) {
  const period = employmentPeriod(role);
  const context = [role.location, role.arrangement].filter(Boolean).join(" · ");
  const sections = [
    { title: "Responsibilities", items: role.responsibilities },
    { title: "Achievements", items: role.achievements },
  ];

  return (
    <>
      <header className={styles.roleHeader}>
        <div>
          <h3 className={editorial.sectionTitle}>{role.title}</h3>
          <p className={styles.employer}>{role.employer}</p>
        </div>
        {(period || context) && (
          <div className={styles.roleContext}>
            {period && <p className={styles.period}><CalendarDays size={15} aria-hidden="true" /> {period}</p>}
            {context && <p className={styles.arrangement}>{context}</p>}
          </div>
        )}
      </header>
      {role.description && <p className={styles.description}>{role.description}</p>}
      {!!role.technologies?.length && (
        <ul className={styles.tags} role="list" aria-label="Technologies">
          {role.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      )}
      {sections.some(({ items }) => items?.length) && (
        <details className={styles.disclosure}>
          <summary>Role details <ChevronDown className={styles.chevron} size={18} aria-hidden="true" /></summary>
          <div className={styles.details}>
            {sections.map(({ title, items }) => items?.length ? (
              <div className={styles.detailSection} key={title}>
                <h4>{title}</h4>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ) : null)}
          </div>
        </details>
      )}
    </>
  );
}

export default function ExperiencePage() {
  const datedRoles = previousEmployment.filter(({ startDate }) => startDate);
  const undatedRoles = previousEmployment.filter(({ startDate }) => !startDate);

  return (
    <div className={`site-container ${editorial.page}`}>
      <EditorialHeader title="Experience">Enterprise software engineering, technical education and freelance development.</EditorialHeader>
      <section aria-labelledby="current-role">
        <Card className={styles.current}>
          <h2 id="current-role" className={`${editorial.label} ${styles.currentLabel}`}>
            <BriefcaseBusiness aria-hidden="true" size={17} /> Current role
          </h2>
          <Role role={currentEmployment} />
        </Card>
      </section>
      <div className={styles.history}>
        <section aria-labelledby="previous-roles">
          <h2 id="previous-roles" className={editorial.sectionTitle}>Previous roles</h2>
          <ul className={styles.timeline} role="list">
            {datedRoles.map((role) => (
              <li key={role.employer}><Card className={styles.role}><Role role={role} /></Card></li>
            ))}
          </ul>
        </section>
        {!!undatedRoles.length && (
          <section aria-labelledby="additional-roles">
            <h2 id="additional-roles" className={editorial.sectionTitle}>Additional experience</h2>
            {undatedRoles.map((role) => <Card key={role.employer} className={styles.role}><Role role={role} /></Card>)}
          </section>
        )}
      </div>
    </div>
  );
}
