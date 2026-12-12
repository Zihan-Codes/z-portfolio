import Image from "next/image";
import styles from "./brand-icon.module.css";

export function BrandIcon({ slug, size = 16 }: { slug: string; size?: number }) {
  return <Image className={styles.icon} src={`/images/brands/${slug}.svg`} width={size} height={size} alt="" />;
}
