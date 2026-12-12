import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sprout, TrainFront } from "lucide-react";
import { OrganizationLogo } from "@/components/portfolio/organization-logo";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { about } from "@/content/about";
import { education, universityOfMoratuwa } from "@/content/education";
import { pageMetadata } from "@/lib/site-metadata";
import styles from "./about.module.css";

export const metadata = pageMetadata("/about", "About", about.introduction);

const interestIcons = { sprout: Sprout, train: TrainFront };

export default function AboutPage() {
  const { beyond, graduation } = about;

  return (
    <div className={`site-container ${editorial.page}`}>
      <EditorialHeader title="About me">{about.introduction}</EditorialHeader>
      <div className={styles.layout}>
        <div className={styles.story}>
          {about.sections.map(({ id, title, paragraphs, photo }) => (
            <section key={title} id={id} className={photo ? styles.illustrated : undefined}>
              <div>
                <h2 className={editorial.sectionTitle}>{title}</h2>
                {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              {photo && (
                <figure className={styles.journeyPhoto}>
                  <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(min-width: 640px) 152px, 144px" />
                </figure>
              )}
            </section>
          ))}
          <Link href="/experience" className={buttonVariants({ variant: "outline" })}>
            View experience <ArrowRight aria-hidden="true" />
          </Link>
          <section className={`${styles.illustrated} ${styles.graduation}`}>
            <div>
              <h2 className={editorial.sectionTitle}>{graduation.title}</h2>
              {graduation.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <figure className={styles.graduationPhoto}>
              <Image
                src={graduation.photo.src}
                alt={graduation.photo.alt}
                width={graduation.photo.width}
                height={graduation.photo.height}
                sizes="(min-width: 640px) 176px, 160px"
              />
            </figure>
          </section>
        </div>
        <aside aria-labelledby="education-title">
          <Card className={styles.education}>
            <div className={styles.educationHeader}>
              <OrganizationLogo name={universityOfMoratuwa.name} logo={universityOfMoratuwa.logo} />
              <h2 id="education-title" className={editorial.label}>Education</h2>
            </div>
            {education.map(({ name, institution, status, period, details }) => (
              <section key={name}>
                <h3 className={editorial.sectionTitle}>{name}</h3>
                <p>{institution}</p>
                <p>{[status, period].filter(Boolean).join(" · ")}</p>
                {details && <p>{details.join(" · ")}</p>}
              </section>
            ))}
          </Card>
        </aside>
      </div>
      <section className={styles.beyond} aria-labelledby="beyond-title">
        <h2 id="beyond-title" className={editorial.sectionTitle}>{beyond.title}</h2>
        <p className={styles.beyondSubtitle}>{beyond.subtitle}</p>
        <div className={styles.interestGrid}>
          {beyond.interests.map(({ title, icon, image, paragraphs, tags }) => {
            const Icon = interestIcons[icon];
            return (
              <Card key={title} className={styles.interestCard}>
                <div className={styles.interestImage}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1280px) 590px, (min-width: 768px) 48vw, 100vw"
                    style={{ objectPosition: image.position }}
                  />
                </div>
                <div className={styles.interestBody}>
                  <h3><Icon size={21} aria-hidden="true" /> {title}</h3>
                  {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  <ul className={styles.interestTags} aria-label={`${title} interests`} role="list">
                    {tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
              </Card>
            );
          })}
        </div>
        <p className={styles.illustrationNote}>{beyond.illustrationNote}</p>
      </section>
    </div>
  );
}
