import { ContactLinks } from "@/components/portfolio/contact-links";
import { personal } from "@/content/personal";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <span>{personal.name} <span className="footer-location">/ {personal.location}</span></span>
        <ContactLinks className="footer-links" />
      </div>
    </footer>
  );
}
