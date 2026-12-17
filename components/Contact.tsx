"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle, Github, Linkedin, Instagram, Mail, MapPin, Phone, Send } from "lucide-react";
import Reveal from "./Reveal";
import { personal } from "@/lib/data";

type Status = "idle" | "sending" | "success" | "error";
const EMPTY = { name: "", email: "", subject: "", message: "" };

const INFO = [
  { Icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
  { Icon: Phone, label: "Phone", value: personal.phone, href: `tel:${personal.phone}` },
  { Icon: MapPin, label: "Location", value: personal.location, href: undefined },
];

const SOCIALS = [
  { Icon: Github, label: "GitHub", href: personal.github },
  { Icon: Linkedin, label: "LinkedIn", href: personal.linkedin },
  { Icon: Instagram, label: "Instagram", href: personal.instagram },
];

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<Status>("idle");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const settle = (s: Status, ms: number) => setTimeout(() => setStatus("idle"), ms) && setStatus(s);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setForm(EMPTY);
        settle("success", 6000);
      } else settle("error", 5000);
    } catch {
      settle("error", 5000);
    }
  };

  return (
    <section id="contact" className="section section--alt">
      <div className="container contact-grid">
        <Reveal>
          <span className="eyebrow">Contact</span>
          <h2 className="contact-title">Get in touch</h2>
          <p className="contact-copy">
            Hiring for a backend or full-stack role, or have a project in mind? Send a message and I&apos;ll reply within 24 hours.
          </p>

          <div className="contact-list">
            {INFO.map(({ Icon, label, value, href }) => {
              const inner = (
                <>
                  <span className="contact-ico"><Icon size={18} /></span>
                  <span>
                    <span className="contact-label">{label}</span>
                    <span className="contact-value">{value}</span>
                  </span>
                </>
              );
              return href ? (
                <a key={label} href={href} className="contact-item">{inner}</a>
              ) : (
                <div key={label} className="contact-item">{inner}</div>
              );
            })}
          </div>

          <div className="socials" style={{ marginTop: 0 }}>
            {SOCIALS.map(({ Icon, label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={label}>
                <Icon size={17} />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="card form">
            <div className="form-row">
              <div className="field">
                <label htmlFor="c-name">Your name</label>
                <input id="c-name" className="input" name="name" value={form.name} onChange={onChange} placeholder="Jane Doe" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="c-email">Email address</label>
                <input id="c-email" className="input" name="email" type="email" value={form.email} onChange={onChange} placeholder="jane@company.com" autoComplete="email" required />
              </div>
            </div>
            <div className="field">
              <label htmlFor="c-subject">Subject</label>
              <input id="c-subject" className="input" name="subject" value={form.subject} onChange={onChange} placeholder="Backend Developer opportunity" required />
            </div>
            <div className="field">
              <label htmlFor="c-message">Message</label>
              <textarea id="c-message" className="input" name="message" value={form.message} onChange={onChange} placeholder="Tell me about the role or project…" rows={5} required />
            </div>

            <button type="submit" className="btn btn-primary" disabled={status === "sending" || status === "success"}>
              {status === "sending" ? <><span className="spinner" /> Sending…</>
                : status === "success" ? <><CheckCircle size={17} /> Message sent</>
                : status === "error" ? <><AlertCircle size={17} /> Failed — try again</>
                : <><Send size={17} /> Send message</>}
            </button>

            <div aria-live="polite">
              {status === "success" && <div className="alert alert--ok">Thanks! I&apos;ll get back to you within 24 hours.</div>}
              {status === "error" && (
                <div className="alert alert--err">
                  Something went wrong. Email me directly at <a href={`mailto:${personal.email}`}>{personal.email}</a>.
                </div>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
