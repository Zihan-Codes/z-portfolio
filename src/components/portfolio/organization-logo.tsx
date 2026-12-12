import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import styles from "./organization-logo.module.css";

export type OrganizationLogoData = {
  initials: string;
  image?: { src: `/images/${string}`; width: number; height: number };
};

export function OrganizationLogo({ name, logo }: { name: string; logo: OrganizationLogoData }) {
  const { image, initials } = logo;
  const isWide = !!image && image.width > 2 * image.height;
  const hasImage = image && existsSync(join(process.cwd(), "public", image.src.slice(1)));

  return (
    <span className={isWide ? `${styles.frame} ${styles.wide}` : styles.frame}>
      {hasImage ? (
        <span className={styles.image}>
          <Image src={image.src} alt={`${name} logo`} fill sizes={isWide ? "112px" : "48px"} />
        </span>
      ) : (
        <span className={styles.initials} aria-hidden="true">{initials}</span>
      )}
    </span>
  );
}
