import Link from "next/link";
import { personal } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {personal.name} · {personal.location}</p>
        <nav className="footer-links" aria-label="Footer">
          <Link href="/#about">About</Link>
          <Link href="/projects">Projects</Link>
          <a href={personal.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={`mailto:${personal.email}`}>Email</a>
        </nav>
      </div>
    </footer>
  );
}
