"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";
import Footer from "@/components/Footer";
import { Search, SlidersHorizontal } from "lucide-react";

const CATS = ["All", "Full Stack", "Frontend", "AI / Full Stack"];

export default function ProjectsPage() {
  const [active,  setActive]  = useState("All");
  const [query,   setQuery]   = useState("");
  const [visible, setVisible] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  /* reveal header */
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("visible"); io.disconnect(); } },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const filtered = projects.filter((p) => {
    const catOk = active === "All" || p.category === active;
    const qLow  = query.toLowerCase();
    const qOk   = !query ||
      p.title.toLowerCase().includes(qLow) ||
      p.tech.some((t) => t.toLowerCase().includes(qLow));
    return catOk && qOk;
  });

  return (
    <>
      <section
        className="bg-hero projects-page"
      >
        {/* Top gradient bar */}
        <div className="projects-accent-bar" />

        <div className="container">
          {/* Page header */}
          <div
            ref={headerRef}
            className="reveal text-center projects-page-heading"
          >
            <span className="section-tag section-tag--cyan">MY WORK</span>
            <h1 className="section-title gradient-text projects-page-title">
              All Projects
            </h1>
            <p className="section-subtitle">
              Every project here is a problem I solved and a skill I gained.
              Built with passion from Lahore, Pakistan 🇵🇰
            </p>
          </div>

          {/* Controls */}
          <div
            className="projects-controls"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s",
            }}
          >
            {/* Search */}
            <div className="projects-search">
              <Search
                size={15}
                className="projects-search-icon"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects or tech…"
                className="form-input projects-search-input"
              />
            </div>

            {/* Category filter */}
            <div className="projects-filter-row">
              <SlidersHorizontal size={14} className="projects-filter-icon" />
              {CATS.map((c) => (
                <button
                  key={c}
                  className={`filter-btn${active === c ? " active" : ""}`}
                  onClick={() => setActive(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Count */}
          <p className="projects-count">
            Showing{" "}
            <span className="projects-count-number">{filtered.length}</span>
            {" "}project{filtered.length !== 1 ? "s" : ""}
          </p>

          {/* Grid */}
          <div ref={gridRef} className="projects-grid projects-page-grid">
            {filtered.length > 0 ? (
              filtered.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} visible={visible} />
              ))
            ) : (
              <div className="projects-empty">
                <div className="projects-empty-icon">🔍</div>
                <p className="projects-empty-title">
                  No results for &ldquo;{query}&rdquo;
                </p>
                <p className="projects-empty-copy">
                  Try a different keyword or category.
                </p>
              </div>
            )}
          </div>

          {/* Bottom CTA banner */}
          <div className="projects-cta">
            <h3 className="projects-cta-title">
              Want to collaborate on a{" "}
              <span className="gradient-text">project</span>?
            </h3>
            <p className="projects-cta-copy">
              I&apos;m always open to discussing new opportunities and interesting ideas.
            </p>
            <a href="/#contact" className="btn btn-primary btn-lg">
              Let&apos;s Talk
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
