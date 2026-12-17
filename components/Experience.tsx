import { Briefcase, CalendarDays, ExternalLink, GraduationCap, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import { experiences } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Career</span>
          <h2 className="section-title">Experience</h2>
          <p className="section-sub">Professional experience and education.</p>
        </Reveal>

        <ol className="timeline">
          {experiences.map((exp, i) => {
            const Icon = exp.type === "Education" ? GraduationCap : Briefcase;
            const current = i === 0;
            const website = "website" in exp ? exp.website : undefined;
            return (
              <li key={`${exp.role}-${exp.organization}`} className={`tl-item${current ? " tl-item--current" : ""}`}>
                <span className="tl-dot" aria-hidden="true"><Icon size={14} /></span>
                <Reveal delay={0.06 * i}>
                  <article className="card tl-card">
                    <div className="tl-top">
                      <div>
                        <span className="tl-type">{current ? "Current role" : exp.type}</span>
                        <h3 className="tl-role">{exp.role}</h3>
                        {website ? (
                          <a className="tl-org" href={website} target="_blank" rel="noopener noreferrer">
                            {exp.organization} <ExternalLink size={13} />
                          </a>
                        ) : (
                          <span className="tl-org">{exp.organization}</span>
                        )}
                      </div>
                      <div className="tl-meta">
                        <span><CalendarDays size={14} /> {exp.period}</span>
                        <span><MapPin size={14} /> {exp.location}</span>
                      </div>
                    </div>
                    <p className="tl-desc">{exp.description}</p>
                    <ul className="chips">
                      {exp.highlights.map((h) => <li key={h} className="tag">{h}</li>)}
                    </ul>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
