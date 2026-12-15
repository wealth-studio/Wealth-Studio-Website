"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  ["Product design", "/product-design"],
  ["Development", "/software-development"],
  ["Quantity surveying", "/quantity-surveying"],
  ["About", "/about"],
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Wealth Studio home" onClick={() => setOpen(false)}>
          <span className="brand-monogram" aria-hidden="true">W<span>.</span></span>
          <span className="brand-name">WEALTH<br />STUDIO</span>
        </Link>
        <button className="menu-toggle" type="button" aria-controls="site-navigation" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>
          <span /><span />
        </button>
        <nav id="site-navigation" className={`site-nav${open ? " is-open" : ""}`} aria-label="Main navigation">
          {links.map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
          <Link className="nav-contact" href="/contact" onClick={() => setOpen(false)}>Contact <span aria-hidden="true">↗</span></Link>
        </nav>
      </div>
    </header>
  );
}
