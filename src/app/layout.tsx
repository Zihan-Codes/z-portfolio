import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Navigation } from "@/components/layout/navigation";
import { QuickContact } from "@/components/layout/quick-contact";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { personal } from "@/content/personal";
import { buildSearchIndex } from "@/lib/search-index";
import { indexable } from "@/lib/site-metadata";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  title: { default: personal.name, template: "%s | " + personal.name },
  robots: indexable ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${mono.variable} ${space.variable}`}>
      <body>
        <ThemeProvider>
          <a className="skip-link" href="#main-content">Skip to content</a>
          <Navigation searchEntries={buildSearchIndex()} />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer />
          <QuickContact />
        </ThemeProvider>
      </body>
    </html>
  );
}
