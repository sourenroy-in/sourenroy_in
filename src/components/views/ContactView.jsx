/*
 * What: Contact links, copy-email button, socials and a form that opens the mail app.
 * Why it exists: Offers a clear way to get in touch with no backend and no stored data.
 */

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { profile } from "../../data/content.js";

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

export default function ContactView({ onNotify }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    if (error) setError("");
  };

  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email, and a short message.");
      return;
    }
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\nFrom: ${form.name} (${form.email})`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    onNotify("Opening your email app with the message ready to send.");
  };

  const copyValue = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      window.setTimeout(() => setCopied(""), 1600);
      onNotify(`${label} copied to the clipboard.`);
    } catch {
      onNotify(`${label}: ${value}`);
    }
  };

  return (
    <article className="md-view contact-view">
      <header className="doc-head contact-head">
        <div className="doc-head-main">
          <span className="eyebrow">contact.md</span>
          <h1>
            Let&apos;s build something{" "}
            <span className="text-gradient">great</span>.
          </h1>
          <p>
            I’m open to software developer roles and web projects. The fastest
            way to reach me is by email or LinkedIn.
          </p>
          <div className="availability">
            <span className="status-dot" />
            {profile.availability}
          </div>
        </div>
      </header>

      <div className="contact-grid">
        <section className="panel-card contact-form-card">
          <span className="eyebrow">Send a message</span>
          <h2>Email me directly</h2>
          <form onSubmit={submit} noValidate>
            <div className="form-row">
              <label>
                <span>Your name</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Your name"
                  autoComplete="name"
                />
              </label>
              <label>
                <span>Your email</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </label>
            </div>
            <label>
              <span>Message</span>
              <textarea
                rows={6}
                value={form.message}
                onChange={update("message")}
                placeholder="Tell me about the role or project..."
              />
            </label>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                <Send size={15} />
                Send message
              </button>
              <span className="form-note">
                This opens your email app — no data is stored.
              </span>
            </div>
          </form>
        </section>

        <aside className="contact-side">
          <div className="panel-card contact-card">
            <span className="eyebrow">Direct contact</span>
            <button
              type="button"
              className="contact-email"
              onClick={() => copyValue(profile.email, "Email address")}
            >
              <Mail size={16} />
              <span>{profile.email}</span>
              {copied === "Email address" ? (
                <Check size={14} />
              ) : (
                <Copy size={14} />
              )}
            </button>
            <a
              className="contact-email"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
            >
              <Linkedin size={16} />
              <span>linkedin.com/in/sourenroy-in</span>
              <ArrowUpRight size={14} />
            </a>
            <div className="contact-detail">
              <MapPin size={15} />
              <span>{profile.location}</span>
            </div>
            <div className="contact-detail">
              <Clock size={15} />
              <span>{profile.timezone}</span>
            </div>
          </div>

          <div className="panel-card contact-card contact-socials">
            <span className="eyebrow">Links</span>
            {profile.socials
              .filter((social) => social.id !== "email")
              .map((social) => {
                const Icon = SOCIAL_ICONS[social.id] || ArrowUpRight;
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <span className="social-icon">
                      <Icon size={15} />
                    </span>
                    <span className="social-text">
                      <strong>{social.label}</strong>
                      <small>{social.handle}</small>
                    </span>
                    <ArrowUpRight size={14} />
                  </a>
                );
              })}
            <a href={`mailto:${profile.email}`}>
              <span className="social-icon">
                <Mail size={15} />
              </span>
              <span className="social-text">
                <strong>Email</strong>
                <small>{profile.email}</small>
              </span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="contact-terminal" aria-hidden="true">
            <span className="term-prompt">$</span> echo &quot;let&apos;s
            connect&quot;
            <br />
            <span className="term-success">→ {profile.email}</span>
            <span className="term-cursor" />
          </div>
        </aside>
      </div>
    </article>
  );
}
