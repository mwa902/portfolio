"use client";

import { useEffect, useRef } from "react";
import { Briefcase, CalendarDays, ExternalLink, GraduationCap, MapPin } from "lucide-react";
import { experiences } from "@/lib/data";

function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    element.classList.add("reveal");
    element.style.transitionDelay = `${delay}s`;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [delay]);

  return ref;
}

export default function Experience() {
  const headingRef = useReveal(0);

  return (
    <section id="experience" className="section bg-experience">
      <div className="section-sep" />
      <div className="container">
        <div ref={headingRef} className="text-center" style={{ marginBottom: "3.5rem" }}>
          <span className="eyebrow eyebrow--cyan">My Journey</span>
          <h2 className="section-title gradient-text">Experience &amp; Education</h2>
          <p className="section-subtitle">
            Where I&apos;ve been building, learning, and growing as a developer.
          </p>
        </div>

        <div className="experience-list">
          {experiences.map((experience, index) => {
            const Icon = experience.type === "Education" ? GraduationCap : Briefcase;

            return (
              <ExperienceItem
                key={`${experience.role}-${experience.organization}`}
                experience={experience}
                Icon={Icon}
                index={index}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ExperienceItem({
  experience,
  Icon,
  index,
}: {
  experience: (typeof experiences)[number];
  Icon: typeof Briefcase;
  index: number;
}) {
  const itemRef = useReveal(index * 0.08);

  return (
    <article ref={itemRef} className="experience-item">
      <div className="experience-marker" aria-hidden="true">
        <Icon size={18} strokeWidth={2.2} />
      </div>

      <div className="experience-card">
        <div className="experience-main">
          <div>
            <span className="experience-type">{experience.type}</span>
            <h3 className="experience-role">{experience.role}</h3>
            {"website" in experience && experience.website ? (
              <a
                className="experience-org experience-org-link"
                href={experience.website}
                target="_blank"
                rel="noopener noreferrer"
              >
                {experience.organization}
                <ExternalLink size={13} />
              </a>
            ) : (
              <p className="experience-org">{experience.organization}</p>
            )}
          </div>

          <div className="experience-meta">
            <span><CalendarDays size={14} /> {experience.period}</span>
            <span><MapPin size={14} /> {experience.location}</span>
          </div>
        </div>

        <p className="experience-description">{experience.description}</p>

        <div className="experience-highlights">
          {experience.highlights.map((highlight) => (
            <span key={highlight} className="tech-tag">{highlight}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
