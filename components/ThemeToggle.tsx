"use client";

import { useLayoutEffect } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

const current = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";

/** Fixed side-rail theme switch. Icons and label are swapped by CSS so SSR and client always match. */
export default function ThemeToggle() {
  /* React Strict Mode can clear the attribute set by the inline script in dev; re-apply it. */
  useLayoutEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") document.documentElement.setAttribute("data-theme", saved);
    } catch {}
  }, []);

  const toggle = () => {
    const next: Theme = current() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch {}
  };

  return (
    <div className="theme-rail" role="complementary" aria-label="Theme toggle">
      <div className="theme-rail-line" />
      <button type="button" onClick={toggle} className="theme-rail-btn" aria-label="Toggle light and dark theme" title="Toggle theme">
        <span className="theme-rail-icon theme-rail-icon--moon"><Moon size={15} strokeWidth={2.5} /></span>
        <span className="theme-rail-icon theme-rail-icon--sun"><Sun size={15} strokeWidth={2.5} /></span>
      </button>
      <span className="theme-rail-label theme-rail-label--dark">DARK</span>
      <span className="theme-rail-label theme-rail-label--light">LIGHT</span>
    </div>
  );
}
