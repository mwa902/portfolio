"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { personal } from "@/lib/data";

const LINKS = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nb${scrolled || open ? " nb--scrolled" : ""}`}>
      <nav className="container nb-inner" aria-label="Main">
        <Link href="/" className="nb-logo" aria-label={`${personal.name} — home`}>
          <span className="nb-mark">{personal.initials}</span>
          <span className="nb-logo-text">
            {personal.name}
            <small>Backend &amp; Full-Stack Developer</small>
          </span>
        </Link>

        <ul className="nb-links">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="nb-link" aria-current={pathname === l.href ? "page" : undefined}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nb-actions">
          <Link href="/#contact" className="btn btn-primary btn-sm nb-cta">Hire me</Link>
          <button
            type="button"
            className="icon-btn nb-burger"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <div className={`nb-drawer${open ? " nb-drawer--open" : ""}`}>
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="nb-link" onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        <Link href="/#contact" className="btn btn-primary" style={{ width: "100%", marginTop: 18 }} onClick={() => setOpen(false)}>
          Hire me
        </Link>
      </div>
    </header>
  );
}
