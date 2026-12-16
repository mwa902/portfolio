"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Code2 } from "lucide-react";

const LINKS = [
  { label: "Home",     href: "/"         },
  { label: "About",    href: "/#about"   },
  { label: "Skills",   href: "/#skills"  },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/projects" },
  { label: "Contact",  href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const pathname                = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header className={`nb-header${scrolled ? " nb-scrolled" : ""}`}>
      <nav className="container nb-inner">

        {/* Logo */}
        <Link href="/" className="nb-logo">
          <span className="nb-logo-icon">
            <Code2 size={17} strokeWidth={2.5} />
          </span>
          <span className="nb-logo-text">
            <span>Wahad</span>.dev
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="nb-links">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={`nav-link${pathname === l.href ? " active" : ""}`}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a href="/#contact" className="btn btn-primary btn-sm nb-cta">
          Hire Me
        </a>

        {/* Mobile hamburger */}
        <button
          className="nb-toggle"
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div className={`nb-drawer${open ? " nb-drawer--open" : ""}`}>
        <ul className="nb-drawer-list">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`nav-link nb-drawer-link${pathname === l.href ? " active" : ""}`}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="nb-mobile-cta-item">
            <a href="/#contact" className="btn btn-primary nb-mobile-cta"
               onClick={() => setOpen(false)}>
              Hire Me
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
