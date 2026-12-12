import Image from "next/image";
import { BookOpen, Building2, CalendarDays, CarFront, Database, Hospital, Layers3, Receipt, ShieldCheck } from "lucide-react";
import type { ProjectIllustration, ProjectImage } from "@/content/projects";
import { cn } from "@/lib/utils";
import styles from "./project-media.module.css";

const illustrations = {
  security: ShieldCheck,
  diary: BookOpen,
  schedule: CalendarDays,
  hospital: Hospital,
  inventory: Database,
  vehicle: CarFront,
  payments: Receipt,
  enterprise: Building2,
} satisfies Record<ProjectIllustration, typeof Layers3>;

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
    <div className={cn(styles.media, illustration && styles[illustration], className)}>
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
