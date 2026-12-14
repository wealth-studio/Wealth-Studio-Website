import Link from "next/link";
import { profile } from "@/lib/portfolio";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-width">
        <Link className="brand footer-brand" href="/" aria-label="Wealth Studio home">
          <span className="brand-monogram" aria-hidden="true">W<span>.</span></span>
          <span className="brand-name">WEALTH<br />STUDIO</span>
        </Link>
        <p>Thoughtful work across digital products, software, and the built environment.</p>
        <Link className="footer-contact" href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="footer-bottom page-width">
        <span>© {new Date().getFullYear()} Temitope Alaketu</span>
        <div className="footer-links" aria-label="Social links">
          <a href={profile.behance} target="_blank" rel="noreferrer">Behance ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
        <a className="admin-entry" href="/admin/login">Admin</a>
      </div>
    </footer>
  );
}
