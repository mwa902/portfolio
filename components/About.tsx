"use client";

import { useEffect, useRef } from "react";
import { personal } from "@/lib/data";
import { MapPin, GraduationCap, CalendarDays, Briefcase } from "lucide-react";

function useReveal(cls = "reveal", delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    el.classList.add(cls);
    el.style.transitionDelay = `${delay}s`;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("visible"); io.disconnect(); } },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [cls, delay]);
  return ref;
}

const STATS = [
  { value:"2+",  label:"Years Coding"    },
  { value:"20+", label:"Projects Built"  },
  { value:"10+", label:"Technologies"    },
  { value:"∞",   label:"Cups of Chai ☕" },
];

export default function About() {
  const l = useReveal("reveal-l", 0);
  const r = useReveal("reveal-r", 0.12);

  return (
    <section id="about" className="section bg-about">
      <div className="section-sep" />
      <div className="container">

        <div className="text-center section-heading">
          <span className="eyebrow eyebrow--cyan">Who I Am</span>
          <h2 className="section-title gradient-text">About Me</h2>
          <p className="section-subtitle">Developer, student, chai enthusiast.</p>
        </div>

        <div className="about-grid">
          {/* Profile card */}
          <div ref={l}>
            <div className="about-card">
              <div className="about-avatar-area">
                <div className="about-avatar-wrap anim-pulse-ring">
                  <div className="about-avatar-inner">👨‍💻</div>
                </div>
              </div>
              <h3 className="about-name">{personal.name}</h3>
              <p className="about-role">{personal.role}</p>

              {[
                { Icon: MapPin,        text: personal.location       },
                { Icon: GraduationCap, text: personal.university     },
                { Icon: Briefcase,     text: "Open to opportunities" },
                { Icon: CalendarDays,  text: "2+ Years Experience"   },
              ].map(({ Icon, text }, i) => (
                <div key={i} className="about-info-row">
                  <span className="icon"><Icon size={14} /></span>
                  <span className="about-info-text">{text}</span>
                </div>
              ))}

              {/* decorative glow */}
              <div className="about-card-glow" />
            </div>
          </div>

          {/* Bio + stats */}
          <div ref={r} className="about-bio-column">
            <p className="about-bio about-bio-first">
              {personal.bio}
            </p>
            <p className="about-bio about-bio-second">
              When I&apos;m not coding you&apos;ll find me exploring new dev trends, contributing to open source,
              sipping chai with a good tutorial, or talking football. Great code tells a story — I love crafting that story.
            </p>

            <div className="stats-grid">
              {STATS.map(({ value, label }) => (
                <div key={label} className="stat-card">
                  <div className="stat-value">{value}</div>
                  <div className="stat-label">{label}</div>
                </div>
              ))}
            </div>

            <div className="about-actions">
              <a href="/#contact" className="btn btn-primary">Get in Touch</a>
              <a href="/resume.pdf" download="Wahad-Ahmed-Resume.pdf" className="btn btn-outline">Download Resume</a>
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline">GitHub Profile</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
