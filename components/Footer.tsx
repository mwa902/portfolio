import { personal } from "@/lib/data";
import { Github, Linkedin, Instagram, Heart, Code2 } from "lucide-react";
import Link from "next/link";

const NAV = [
  { label:"Home",     href:"/"         },
  { label:"About",    href:"/#about"   },
  { label:"Skills",   href:"/#skills"  },
  { label:"Projects", href:"/projects" },
  { label:"Contact",  href:"/#contact" },
];
const SOCIAL = [
  { Icon:Github,   label:"GitHub",   href:personal.github   },
  { Icon:Linkedin, label:"LinkedIn", href:personal.linkedin },
  { Icon:Instagram, label:"Instagram", href:personal.instagram },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">

          {/* Brand */}
          <div>
            <Link href="/" className="footer-brand">
              <div className="footer-brand-icon">
                <Code2 size={16} />
              </div>
              <span className="footer-brand-text">
                <span className="footer-brand-cyan">Wahad</span>
                <span className="footer-brand-name">.dev</span>
              </span>
            </Link>
            <p className="footer-description">
              Full-stack web developer from Lahore, Pakistan. Building modern web experiences one component at a time.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="footer-heading">Quick Links</p>
            <ul className="footer-links">
              {NAV.map(({ label, href }) => (
                <li key={label}><Link href={href} className="nav-link footer-link">{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="footer-heading">Connect</p>
            <div className="footer-connect">
              {SOCIAL.map(({ Icon, label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className="nav-link footer-connect-link">
                  <Icon size={13} /> {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">© {year} Wahad Ahmed · All rights reserved.</p>
          <p className="footer-made">
            Made with <Heart size={11} className="footer-heart" /> in <span className="footer-location">Lahore, Pakistan 🇵🇰</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
