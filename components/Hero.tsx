import Link from "next/link";
import { ArrowRight, Download, Github, Linkedin, Instagram, Briefcase } from "lucide-react";
import Avatar from "./Avatar";
import { personal, projects } from "@/lib/data";

const STACK = ["Node.js", "NestJS", "TypeScript", "PostgreSQL", "MongoDB", "React", "Next.js"];

const STATS = [
  { n: "2+", l: "Years coding" },
  { n: "3", l: "Engineering roles" },
  { n: String(projects.length), l: "Projects built" },
  { n: "Lead", l: "Backend @ AT Soft" },
];

const SOCIALS = [
  { href: personal.github, Icon: Github, label: "GitHub" },
  { href: personal.linkedin, Icon: Linkedin, label: "LinkedIn" },
  { href: personal.instagram, Icon: Instagram, label: "Instagram" },
];

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="container hero-grid">
        <div>
          <span className="pill">
            <span className="pulse" />
            Open to new opportunities · {personal.location}
          </span>

          <h1 id="hero-name" className="hero-name">
            Wahad Ahmed
          </h1>
          <p className="hero-headline">{personal.headline}</p>
          <p className="hero-intro">{personal.intro}</p>

          <ul className="hero-stack" aria-label="Core stack">
            {STACK.map((t) => (
              <li key={t} className="tag">{t}</li>
            ))}
          </ul>

          <div className="hero-cta">
            <Link href="/projects" className="btn btn-primary">
              View projects <ArrowRight size={17} />
            </Link>
            <a href="/resume.pdf" download="Wahad-Ahmed-Resume.pdf" className="btn btn-ghost">
              <Download size={17} /> Resume
            </a>
          </div>

          <div className="socials">
            <span className="socials-label">Find me</span>
            {SOCIALS.map(({ href, Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={label}>
                <Icon size={17} />
              </a>
            ))}
          </div>

          <dl className="stats">
            {STATS.map(({ n, l }) => (
              <div key={l}>
                <dd className="stat-n" style={{ margin: 0 }}>{n}</dd>
                <dt className="stat-l">{l}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="hv">
          <div className="hv-frame">
            <Avatar priority sizes="(max-width: 960px) 380px, 440px" />
          </div>

          <div className="card hv-caption">
            <span className="fc-ico"><Briefcase size={18} /></span>
            <span>
              <span className="fc-title">Backend Developer &amp; Team Lead</span>
              <span className="fc-sub">{personal.company}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
