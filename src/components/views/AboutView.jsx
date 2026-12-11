/*
 * What: Photo, bio, experience timeline, education, skills and fun facts.
 * Why it exists: Personal background deserves a distinct layout from project cards.
 */

import {
  ArrowUpRight,
  BriefcaseBusiness,
  Coffee,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  education,
  experience,
  funFacts,
  profile,
  skillGroups,
} from "../../data/content.js";

export default function AboutView({ onOpenFile }) {
  const photoSrc = `${import.meta.env.BASE_URL}123.jpg`;

  return (
    <article className="md-view about-view">
      <header className="doc-head">
        <div className="doc-head-main">
          <span className="eyebrow">about.md</span>
          <h1>
            A developer who cares about{" "}
            <span className="text-gradient">clear, useful work</span>.
          </h1>
          <p>
            I’m {profile.name}, a software developer focused on the MERN stack.
            I like building web apps that are easy to use, easy to understand,
            and built with solid fundamentals.
          </p>
        </div>
        <figure className="doc-photo">
          <span className="doc-photo-frame">
            <img
              src={photoSrc}
              alt={`${profile.name}, ${profile.role}`}
              width="1280"
              height="720"
            />
          </span>
          <figcaption>
            <span className="status-dot" />
            {profile.name} · {profile.role}
          </figcaption>
        </figure>
      </header>

      <div className="about-grid">
        <div className="about-main">
          <section className="about-section">
            <span className="eyebrow">The short version</span>
            <h2>Hello, nice to meet you.</h2>
            {profile.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </section>

          <section className="about-section">
            <div className="section-heading section-heading-tight">
              <div>
                <span className="eyebrow">Experience</span>
                <h2>Where I&apos;ve worked</h2>
              </div>
              <BriefcaseBusiness size={18} className="section-icon" />
            </div>
            <div className="timeline">
              {experience.map((job) => (
                <div
                  className="timeline-item"
                  key={`${job.role}-${job.period}`}
                >
                  <span className="timeline-dot" />
                  <div className="timeline-head">
                    <h3>{job.role}</h3>
                    <span className="timeline-period">{job.period}</span>
                  </div>
                  <p className="timeline-meta">
                    {job.company} · {job.location}
                  </p>
                  <p>{job.description}</p>
                  <div className="chip-row">
                    {job.stack.map((tech) => (
                      <span className="chip chip-small" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="about-section">
            <div className="section-heading section-heading-tight">
              <div>
                <span className="eyebrow">Skills</span>
                <h2>What I work with</h2>
              </div>
              <button
                type="button"
                className="text-link"
                onClick={() => onOpenFile("skills.json")}
              >
                View skills.json
                <ArrowUpRight size={14} />
              </button>
            </div>
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.id}>
                  <span
                    className="skill-group-dot"
                    style={{ background: group.color }}
                  />
                  <h3>{group.title}</h3>
                  <div className="chip-row">
                    {group.skills.map((skill) => (
                      <span className="chip chip-small" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="about-section about-two-col">
            <div>
              <div className="section-heading section-heading-tight">
                <div>
                  <span className="eyebrow">Education</span>
                  <h2>Where I studied</h2>
                </div>
                <GraduationCap size={18} className="section-icon" />
              </div>
              <div className="panel-card education-card">
                <h3>{education.degree}</h3>
                <p>
                  {education.school} · {education.period}
                </p>
                <p className="muted">{education.note}</p>
              </div>
            </div>
            <div>
              <div className="section-heading section-heading-tight">
                <div>
                  <span className="eyebrow">Off the clock</span>
                  <h2>A few small things</h2>
                </div>
                <Coffee size={18} className="section-icon" />
              </div>
              <ul className="fun-list">
                {funFacts.map((fact) => (
                  <li key={fact}>
                    <Sparkles size={13} /> {fact}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <aside className="about-side">
          <div className="panel-card quick-facts">
            <span className="eyebrow">Quick facts</span>
            <dl>
              {profile.quickFacts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="quick-facts-location">
              <MapPin size={13} />
              {profile.location} · {profile.timezone}
            </div>
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={() => onOpenFile("contact.md")}
            >
              Get in touch
            </button>
          </div>

          <div className="panel-card availability-card">
            <span className="status-dot" />
            <div>
              <strong>{profile.availability}</strong>
              <p>Web projects and full-time roles, wherever the team is.</p>
            </div>
          </div>

          <div className="panel-card mini-socials">
            <span className="eyebrow">Find me</span>
            {profile.socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noreferrer noopener"
              >
                <span>{social.label}</span>
                <span className="muted">{social.handle}</span>
                <ArrowUpRight size={13} />
              </a>
            ))}
          </div>
        </aside>
      </div>
    </article>
  );
}
