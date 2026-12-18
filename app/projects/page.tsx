"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/data";

const CATS = ["All", "Full Stack", "Frontend", "AI / Full Stack"];

export default function ProjectsPage() {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const catOk = active === "All" || p.category === active;
      const qOk = !q || p.title.toLowerCase().includes(q) || p.tech.some((t) => t.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [active, query]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal className="section-head" >
            <span className="eyebrow">Portfolio</span>
            <h1 className="section-title">All projects</h1>
            <p className="section-sub">Things I&apos;ve built across backend, full-stack and frontend.</p>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="controls">
            <div className="search">
              <Search size={16} />
              <label htmlFor="q" className="sr-only">Search projects or technologies</label>
              <input id="q" className="input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects or tech…" />
            </div>
            <div className="filters" role="group" aria-label="Filter by category">
              {CATS.map((c) => (
                <button key={c} type="button" className="filter" aria-pressed={active === c} onClick={() => setActive(c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <p className="count" aria-live="polite">
            Showing <b>{filtered.length}</b> project{filtered.length !== 1 ? "s" : ""}
          </p>

          <div className="projects-grid">
            {filtered.length ? (
              filtered.map((p) => <ProjectCard key={p.id} project={p} />)
            ) : (
              <div className="empty">
                <Search size={28} />
                <h3>No matches</h3>
                <p>Try a different keyword or category.</p>
              </div>
            )}
          </div>

          <div className="cta-band">
            <h3>Have a role or project in mind?</h3>
            <p>I&apos;m open to backend and full-stack opportunities.</p>
            <Link href="/#contact" className="btn btn-primary">Let&apos;s talk</Link>
          </div>
        </div>
      </section>

      <Footer />
      
    </>
  );
}
