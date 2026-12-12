"use client";

import { ArrowUpRight, BriefcaseBusiness, Ellipsis, FolderOpen, House, Monitor, Moon, Sun, UserRound, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useCallback, useRef, useSyncExternalStore } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { personal } from "@/content/personal";
import { links, moreLinks, resume } from "@/lib/navigation";
import type { SearchResult } from "@/lib/search-index";
import { BrandLogo } from "./brand-logo";
import { CommandPalette } from "./command-palette";

const compact = [
  { ...links[0], icon: House },
  { ...links[3], label: "Work", icon: FolderOpen },
  { ...links[2], label: "Career", icon: BriefcaseBusiness },
  { ...links[1], icon: UserRound },
];

const appearances = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

const subscribe = () => () => {};

export function Navigation({ searchEntries }: { searchEntries: readonly SearchResult[] }) {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const { theme, setTheme } = useTheme();
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const current = (href: string) => pathname === href ? "page" as const : undefined;
  const active = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
  const open = () => dialog.current?.showModal();
  const close = useCallback(() => dialog.current?.close(), []);

  return (
    <>
      <header className="site-header">
        <div className="site-container header-inner">
          <Link href="/" className="site-brand" aria-label={personal.name}>
            <BrandLogo />
            <span className="site-brand-wordmark">{personal.wordmark}</span>
          </Link>
          <nav className="desktop-nav" aria-label="Primary">
            {links.map(({ href, label }) => (
              <Link key={href} href={href} prefetch={false} aria-current={current(href)} data-active={active(href)}>{label}</Link>
            ))}
          </nav>
          <div className="header-actions">
            <CommandPalette entries={searchEntries} beforeOpen={close} />
            <Button className="desktop-theme" variant="outline" size="icon" aria-label="Theme settings" aria-haspopup="dialog" aria-controls="site-options" onClick={open}>
              <Sun aria-hidden="true" />
            </Button>
            <Link href={resume.href} prefetch={false} aria-current={current(resume.href)} className={buttonVariants()}>
              Resume <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>
      <nav className="compact-nav" aria-label="Primary">
        <div className="site-container compact-inner">
          {compact.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} prefetch={false} className="compact-link" aria-current={current(href)} data-active={active(href)}>
              <Icon aria-hidden="true" size={18} /> {label}
            </Link>
          ))}
          <button className="compact-link" type="button" aria-haspopup="dialog" aria-controls="site-options" data-active={moreLinks.some(({ href }) => active(href))} onClick={open}>
            <Ellipsis aria-hidden="true" size={18} /> More
          </button>
        </div>
      </nav>
      <dialog id="site-options" ref={dialog} className="options-dialog" aria-labelledby="options-title">
        <div className="options-heading">
          <h2 id="options-title">More options</h2>
          <Button variant="ghost" size="icon" aria-label="Close options" onClick={close}><X aria-hidden="true" /></Button>
        </div>
        <nav className="options-links" aria-label="More pages">
          {moreLinks.map(({ href, label }) => (
            <Link key={href} href={href} prefetch={false} aria-current={current(href)} data-active={active(href)} onNavigate={close}>
              {label} <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          ))}
        </nav>
        <fieldset className="theme-options">
          <legend>Appearance</legend>
          {appearances.map(({ value, label, icon: Icon }) => (
            <label key={value}>
              <input className="sr-only" type="radio" name="portfolio-theme" value={value}
                checked={hydrated ? theme === value : value === "system"} onChange={() => setTheme(value)} />
              <span className={buttonVariants({ variant: "outline", className: "theme-choice" })}>
                <Icon aria-hidden="true" /> {label}
              </span>
            </label>
          ))}
        </fieldset>
      </dialog>
    </>
  );
}
