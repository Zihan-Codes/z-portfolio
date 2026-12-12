import { pageMetadata } from "@/lib/site-metadata";
import { BriefcaseBusiness, ChevronDown } from "lucide-react";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { Card } from "@/components/ui/card";
import { currentEmployment, previousEmployment } from "@/content/experience";
import { personal } from "@/content/personal";
import styles from "./experience.module.css";

export const metadata = pageMetadata("/experience", "Experience", "Career history and professional experience of Mohamed Zihan in Sri Lanka.");

export default function ExperiencePage() {
  return (
    <div className={`site-container ${editorial.page}`}>
      <EditorialHeader title="Experience">My professional background in {personal.location}.</EditorialHeader>
      <div className={styles.layout}>
        <section aria-labelledby="previous-roles">
          <h2 id="previous-roles" className={editorial.sectionTitle}>Previous roles</h2>
          <ul className={styles.timeline} role="list">
            {previousEmployment.map((role) => {
              const sections = [
                { title: "Responsibilities", items: role.responsibilities },
                { title: "Technical contributions", items: role.contributions },
                { title: "Achievements", items: role.achievements },
                { title: "Technologies", items: role.technologies },
              ].filter(({ items }) => items?.length);

              return (
                <li key={role.organization}>
                  <Card>
                    <details className={styles.disclosure}>
                      <summary>
                        <span>
                          <strong>{role.organization}</strong>
                          <span className={styles.arrangement}>{role.title ?? role.arrangement}</span>
                        </span>
                        <ChevronDown className={styles.chevron} size={20} aria-hidden="true" />
                      </summary>
                      <div className={styles.details}>
                        <dl>
                          <div><dt>Work arrangement</dt><dd>{role.arrangement}</dd></div>
                          <div><dt>Dates</dt><dd>{role.dates ?? "Dates pending"}</dd></div>
                        </dl>
                        {sections.length ? sections.map(({ title, items }) => (
                          <div className={styles.detailSection} key={title}>
                            <h3>{title}</h3>
                            <ul>{items?.map((item) => <li key={item}>{item}</li>)}</ul>
                          </div>
                        )) : (
                          <p className={editorial.muted}>Role responsibilities, contributions, achievements and technologies are pending.</p>
                        )}
                      </div>
                    </details>
                  </Card>
                </li>
              );
            })}
          </ul>
        </section>
        <aside aria-labelledby="current-role">
          <Card className={styles.current}>
            <BriefcaseBusiness aria-hidden="true" size={23} />
            <h2 id="current-role" className={editorial.label}>Current role</h2>
            <p className={editorial.sectionTitle}>{personal.role}</p>
            <p>{currentEmployment.employer ?? "Employer details pending."}</p>
          </Card>
        </aside>
      </div>
    </div>
  );
}
