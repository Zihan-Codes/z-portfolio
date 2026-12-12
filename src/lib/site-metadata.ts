import type { Metadata } from "next";
import { personal } from "@/content/personal";

const shareImage = { width: 1200, height: 630, alt: `${personal.name} · ${personal.role}` };

function configuredOrigin() {
  try {
    const url = new URL(process.env.SITE_URL ?? "");
    if (["zihan.lk", "www.zihan.lk"].includes(url.hostname)) return undefined;
    if (url.username || url.password || url.search || url.hash || url.pathname !== "/") return undefined;
    if (url.protocol === "https:" || (url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname))) {
      return url.origin;
    }
  } catch {
    return undefined;
  }
}

export const siteOrigin = configuredOrigin();
export const indexable = !!siteOrigin && process.env.VERCEL_ENV !== "preview";

export function pageMetadata(path: string, title: string, description: string, publishedTime?: string): Metadata {
  const socialTitle = path === "/" ? `${personal.name} · ${personal.role}` : `${title} | ${personal.name}`;
  const url = siteOrigin ? new URL(path, siteOrigin).href : undefined;
  const images = siteOrigin ? [{ ...shareImage, url: new URL("/social-card", siteOrigin).href }] : undefined;
  const social = { title: socialTitle, description, images };

  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      ...social,
      url,
      siteName: personal.name,
      ...(publishedTime ? { type: "article", publishedTime } : { type: "website" }),
    },
    twitter: { ...social, card: "summary_large_image" },
  };
}
