import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";
import styles from "./brand-icon.module.css";

type BrandIconProps = {
  src: ImageProps["src"];
  size?: number;
  monochrome?: boolean;
  className?: string;
  onError?: ImageProps["onError"];
};

export function BrandIcon({ src, size = 16, monochrome = true, className, onError }: BrandIconProps) {
  return (
    <Image
      className={cn(styles.icon, className)}
      data-monochrome={monochrome || undefined}
      src={src}
      width={size}
      height={size}
      alt=""
      onError={onError}
    />
  );
}
