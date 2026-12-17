import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import { projects } from "@/lib/data";

export default function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);
  return (
    <section id="projects-preview" className="section section--alt">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Portfolio</span>
          <h2 className="section-title">Selected projects</h2>
          <p className="section-sub">A few things I&apos;ve built.</p>
        </Reveal>

        <div className="projects-grid">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={0.08 * i}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>

        <Reveal className="section-cta">
          <Link href="/projects" className="btn btn-ghost">
            See all projects <ArrowRight size={17} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
