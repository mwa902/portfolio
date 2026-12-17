import { ExternalLink, Github } from "lucide-react";

export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
  featured: boolean;
  category: string;
  color: string;
}

export default function ProjectCard({ project }: { project: Project }) {
  const hasLive = project.live && project.live !== "#";
  return (
    <article className="card pcard" style={{ "--c": project.color } as React.CSSProperties}>
      <div className="pcard-top">
        <span className="pcard-cat">{project.category}</span>
        <div className="pcard-links">
          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source on GitHub`}>
            <Github size={16} />
          </a>
          {hasLive && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live site`}>
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>

      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <ul className="chips">
        {project.tech.map((t) => <li key={t} className="tag">{t}</li>)}
      </ul>

      <div className="pcard-foot">
        {hasLive ? (
          <a className="pcard-live" href={project.live} target="_blank" rel="noopener noreferrer">
            View live <ExternalLink size={14} />
          </a>
        ) : (
          <span className="pcard-wip">In progress</span>
        )}
      </div>
    </article>
  );
}
