import { NextResponse, type NextRequest } from "next/server";
import journalIndex from "../.generated/journal-index.json";
import { findProject, legacyProjectSlug } from "@/content/projects";

async function hasJournalArticle(slug: string) {
  if (process.env.NODE_ENV === "development") {
    const { readJournalSource } = await import("@/lib/journal-source");
    return !!readJournalSource(slug);
  }
  return journalIndex.some((article) => article.slug === slug);
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, collection, encodedSlug] = pathname.split("/");
  if (!encodedSlug || encodedSlug === "unavailable") return NextResponse.next();

  // An unknown dynamic slug would otherwise stream a 200 shell before notFound runs.
  try {
    const slug = decodeURIComponent(encodedSlug);
    if (collection === "projects" && slug === legacyProjectSlug.from && findProject(legacyProjectSlug.to)) {
      const destination = request.nextUrl.clone();
      destination.pathname = `/projects/${legacyProjectSlug.to}`;
      return NextResponse.redirect(destination, 308);
    }
    const entry = collection === "journal" ? await hasJournalArticle(slug) : findProject(slug);
    if (entry) return NextResponse.next();
  } catch {
    // Malformed percent encoding cannot match a published slug.
  }

  const destination = request.nextUrl.clone();
  destination.pathname = `/${collection}/unavailable`;
  return NextResponse.rewrite(destination);
}

export const config = { matcher: ["/projects/:slug", "/journal/:slug"] };
