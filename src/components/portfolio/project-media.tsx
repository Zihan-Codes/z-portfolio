import Image from "next/image";
import { BookOpen, Layers3, ShieldCheck } from "lucide-react";
import type { ProjectImage } from "@/content/projects";
import { cn } from "@/lib/utils";
import styles from "./project-media.module.css";

const illustrations = { security: ShieldCheck, diary: BookOpen };

export function ProjectMedia({
  image, illustration, className, sizes,
}: {
  image?: ProjectImage;
  illustration?: keyof typeof illustrations;
  className?: string;
  sizes: string;
}) {
  const Icon = illustration ? illustrations[illustration] : Layers3;

  return (
    <div className={cn(styles.media, illustration === "diary" && styles.diary, className)}>
      {image ? (
        <Image src={image.src} alt={image.alt} sizes={sizes} fill />
      ) : (
        <div className={styles.illustration} aria-hidden="true">
          <span className={styles.icon}><Icon size={46} strokeWidth={1.4} /></span>
        </div>
      )}
    </div>
  );
}
