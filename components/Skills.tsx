import { Database, LayoutDashboard, Server, Wrench } from "lucide-react";
import Reveal from "./Reveal";
import { skillGroups } from "@/lib/data";

const ICONS = { server: Server, database: Database, layout: LayoutDashboard, wrench: Wrench } as const;

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Expertise</span>
          <h2 className="section-title">Skills</h2>
          <p className="section-sub">Technologies I work with.</p>
        </Reveal>

        <div className="skills-grid">
          {skillGroups.map((g, i) => {
            const Icon = ICONS[g.icon as keyof typeof ICONS];
            return (
              <Reveal key={g.title} delay={0.07 * i}>
                <div className={`card skill-card${g.primary ? " skill-card--primary" : ""}`}>
                  <div className="skill-head">
                    <span className="service-ico"><Icon size={21} /></span>
                    <div>
                      <h3>{g.title}</h3>
                      <p>{g.blurb}</p>
                    </div>
                    {g.primary && <span className="skill-badge">Core</span>}
                  </div>
                  <ul className="chips">
                    {g.items.map((item) => (
                      <li key={item} className="tag">{item}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
