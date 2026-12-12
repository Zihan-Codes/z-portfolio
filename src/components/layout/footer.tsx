import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { personal } from "@/content/personal";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <span>{personal.name} <span className="footer-location">/ {personal.location}</span></span>
        <Link href="/contact">Contact <ArrowUpRight aria-hidden="true" size={15} /></Link>
      </div>
    </footer>
  );
}
