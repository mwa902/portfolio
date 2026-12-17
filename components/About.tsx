import Link from "next/link";
import { GraduationCap, MapPin, Server, Layers, Users, Mail, Download } from "lucide-react";
import Avatar from "./Avatar";
import Reveal from "./Reveal";
import { personal, services } from "@/lib/data";

const ICONS = { server: Server, layers: Layers, users: Users } as const;

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Introduction</span>
          <h2 className="section-title">About me</h2>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-photo">
            <div className="hv-frame">
              <Avatar sizes="(max-width: 960px) 380px, 380px" />
            </div>
            <div className="card about-meta">
              <div className="meta-row"><MapPin size={17} />{personal.location}</div>
              <div className="meta-row"><GraduationCap size={17} />BS Computer Science · {personal.university.split(",")[0]}</div>
              <div className="meta-row"><Mail size={17} />{personal.email}</div>
            </div>
          </Reveal>

          <div>
            <Reveal delay={0.05}>
              <p className="about-bio">{personal.bio}</p>
              <p className="about-bio">
                Day to day that means <strong>owning backend architecture</strong>, mentoring teammates and
                reviewing code, and making sure what we ship is fast, secure and easy to extend.
              </p>
            </Reveal>

            <div className="services">
              {services.map((s, i) => {
                const Icon = ICONS[s.icon as keyof typeof ICONS];
                return (
                  <Reveal key={s.title} delay={0.08 * (i + 1)}>
                    <div className="card service">
                      <span className="service-ico"><Icon size={21} /></span>
                      <div>
                        <h3>{s.title}</h3>
                        <p>{s.text}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="about-actions" delay={0.3}>
              <Link href="/#contact" className="btn btn-primary">Get in touch</Link>
              <a href="/resume.pdf" download="Wahad-Ahmed-Resume.pdf" className="btn btn-ghost">
                <Download size={17} /> Download resume
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
