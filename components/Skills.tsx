"use client";

import { useEffect, useRef, useState } from "react";
import { skills } from "@/lib/data";

const CATS = ["All","Frontend","Language","Backend","Database","Tools","DevOps"];
const EXTRAS = ["REST APIs","GraphQL","Jest","Vitest","CI/CD","Vercel","AWS S3","Linux","Vite","Zustand","React Query","Prisma","Zod","NextAuth","Shadcn/ui","Webpack"];

function useInView() {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); io.disconnect(); } }, { threshold:0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return { ref, v };
}

function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    el.classList.add("reveal"); el.style.transitionDelay = `${delay}s`;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("visible"); io.disconnect(); } }, { threshold:0.1 });
    io.observe(el); return () => io.disconnect();
  }, [delay]);
  return ref;
}

export default function Skills() {
  const { ref, v } = useInView();
  const hRef = useReveal(0);
  const fRef = useReveal(0.08);
  const cRef = useReveal(0);
  const [active, setActive] = useState("All");
  const list = active === "All" ? skills : skills.filter(s => s.category === active);

  return (
    <section id="skills" className="section bg-skills">
      <div className="section-sep" />
      <div className="container">

        <div ref={hRef} className="text-center skills-heading">
          <span className="eyebrow eyebrow--purple">What I Know</span>
          <h2 className="section-title gradient-text">Skills &amp; Tech Stack</h2>
          <p className="section-subtitle">Technologies I build with daily. Always learning something new.</p>
        </div>

        <div ref={fRef} className="skills-filters">
          {CATS.map(c => (
            <button key={c} className={`filter-btn${active===c?" active":""}`} onClick={() => setActive(c)}>{c}</button>
          ))}
        </div>

        <div ref={ref} className="skills-grid skills-grid-spaced">
          {list.map((sk, i) => (
            <div key={sk.name} className="skill-card" style={{
              opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(16px)",
              transition: `opacity 0.5s ease ${i*0.055}s, transform 0.5s ease ${i*0.055}s, border-color 0.2s, box-shadow 0.2s`,
            }}>
              <div className="skill-card-row">
                <div className="skill-name-wrap">
                  <span className="skill-icon">{sk.icon}</span>
                  <span className="skill-name">{sk.name}</span>
                </div>
                <div className="skill-meta">
                  <span className="skill-category">{sk.category}</span>
                  <span className="skill-level">{sk.level}%</span>
                </div>
              </div>
              <div className="skill-track">
                <div className="skill-fill" style={{ width: v ? `${sk.level}%` : "0%", transitionDelay:`${i*0.055+0.12}s` }} />
              </div>
            </div>
          ))}
        </div>

        <div ref={cRef} className="text-center">
          <p className="skills-extras-label">Also comfortable with</p>
          <div className="skills-extras">
            {EXTRAS.map(t => <span key={t} className="tech-tag">{t}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
