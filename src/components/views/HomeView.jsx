/*
 * What: The README landing page: hero, featured projects, skills, highlights and contact strip.
 * Why it exists: The first impression and the hub that links into every other page.
 */

import {
  ArrowRight,
  ArrowUpRight,
  Command,
  FolderOpen,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import projects from "../../data/projects.js";
import { profile, skillGroups } from "../../data/content.js";
import ProjectArt from "../ProjectArt.jsx";

export default function HomeView({ onOpenFile, onOpenProjectsFolder }) {
  const featured = projects.filter((p) => p.featured);
  const shownProjects = featured.length ? featured : projects.slice(0, 4);

  return (
    <article className="md-view home-view">
      <header className="home-hero">
        <div className="home-hero-copy">
          <div className="availability">
            <span className="status-dot" />
            {profile.availability}
          </div>
          <p className="eyebrow">Software Developer · MERN Stack</p>
          <h1>
            Hi, I&apos;m <span className="text-gradient">{profile.name}</span>.
          </h1>
          <p className="home-tagline">{profile.tagline}</p>
          <p className="home-intro">{profile.intro}</p>

          <div className="home-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={onOpenProjectsFolder}
            >
              <FolderOpen size={16} />
              View projects
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onOpenFile("contact.md")}
            >
              <Mail size={16} />
              Contact me
            </button>
            <a
              className="btn btn-ghost"
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
            >
              <Github size={16} />
              GitHub
            </a>
          </div>

          <dl className="home-stats">
            <div>
              <dt>Role</dt>
              <dd>Software Developer</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>MERN</dd>
            </div>
            <div>
              <dt>Projects</dt>
              <dd>{projects.length} public repos</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>
                <MapPin size={12} /> {profile.location}
              </dd>
            </div>
          </dl>
        </div>

        <div className="home-hero-side">
          <div
            className="hero-terminal"
            role="img"
            aria-label="Quick profile summary"
          >
            <div className="hero-terminal-bar">
              <span className="dot dot-red" />
              <span className="dot dot-yellow" />
              <span className="dot dot-green" />
              <span className="hero-terminal-title">souren-roy — profile</span>
            </div>
            <div className="hero-terminal-body" aria-hidden="true">
              <p>
                <span className="term-prompt">$</span>{" "}
                <span className="term-command">cat profile.json</span>
              </p>
              <p className="term-output term-json">{"{"}</p>
              <p className="term-output term-json">
                &nbsp;&nbsp;&quot;name&quot;:{" "}
                <span className="term-string">&quot;{profile.name}&quot;</span>,
              </p>
              <p className="term-output term-json">
                &nbsp;&nbsp;&quot;role&quot;:{" "}
                <span className="term-string">
                  &quot;Software Developer&quot;
                </span>
                ,
              </p>
              <p className="term-output term-json">
                &nbsp;&nbsp;&quot;stack&quot;:{" "}
                <span className="term-string">
                  &quot;MongoDB, Express, React, Node.js&quot;
                </span>
                ,
              </p>
              <p className="term-output term-json">
                &nbsp;&nbsp;&quot;openToWork&quot;:{" "}
                <span className="term-boolean">true</span>
              </p>
              <p className="term-output term-json">{"}"}</p>
              <p>
                <span className="term-prompt">$</span>{" "}
                <span className="term-command">npm run build</span>
              </p>
              <p className="term-output term-success">
                ✓ ready to build something great
              </p>
              <p>
                <span className="term-prompt">$</span>{" "}
                <span className="term-cursor" />
              </p>
            </div>
          </div>

          <div className="hero-note">
            <span className="hero-note-icon">
              <Command size={15} />
            </span>
            <span>
              <strong>Looking for opportunities</strong>
              I’m open to software developer roles and freelance web projects.
            </span>
          </div>
        </div>
      </header>

      <section className="home-section" id="featured-work">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Projects</span>
            <h2>Things I’ve built</h2>
            <p className="section-lead">
              Real projects with code you can explore on GitHub.
            </p>
          </div>
          <button
            type="button"
            className="text-link"
            onClick={onOpenProjectsFolder}
          >
            Open project list
            <ArrowUpRight size={14} />
          </button>
        </div>

        <div className="project-grid">
          {shownProjects.map((project) => (
            <button
              type="button"
              className="project-card"
              key={project.id}
              onClick={() => onOpenFile(`src/projects/${project.id}.js`)}
              aria-label={`Open ${project.name} project`}
            >
              <ProjectArt project={project} />
              <div className="project-card-body">
                <div className="project-card-title">
                  <h3>{project.name}</h3>
                  <span className="project-card-arrow">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
                <p>{project.tagline}</p>
                <div className="chip-row">
                  {project.tech.slice(0, 3).map((tech) => (
                    <span className="chip chip-small" key={tech}>
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="chip chip-small chip-more">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="home-section" id="project-index">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Project index</span>
            <h2>Jump straight to a repository</h2>
            <p className="section-lead">
              All {projects.length} projects in one place. Click a row to open
              the project page, or use GitHub to jump straight to the real
              repository.
            </p>
          </div>
          <button
            type="button"
            className="text-link"
            onClick={onOpenProjectsFolder}
          >
            Open the full list
            <ArrowUpRight size={14} />
          </button>
        </div>

        <div className="readme-project-index">
          {projects.map((project, index) => (
            <div className="readme-index-row" key={project.id}>
              <button
                type="button"
                className="readme-index-main"
                onClick={() => onOpenFile(`src/projects/${project.id}.js`)}
                aria-label={`Open ${project.name} project page`}
              >
                <span className="readme-index-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="readme-index-copy">
                  <strong>{project.name}</strong>
                  <span>{project.tagline}</span>
                </span>
                <span className="readme-index-path">
                  src/projects/{project.id}.js
                </span>
                <ArrowUpRight size={14} />
              </button>
              <a
                className="readme-index-source"
                href={project.source}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Open ${project.name} on GitHub`}
                title="Open the project on GitHub"
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="home-section home-toolbox">
        <div className="toolbox-card">
          <span className="eyebrow">Skills</span>
          <h2>What I work with</h2>
          <p>
            I focus on the MERN stack and the fundamentals that make web apps
            reliable, easy to use, and easy to maintain.
          </p>
          <div className="stack-groups">
            {skillGroups.map((group) => (
              <div className="stack-group" key={group.id}>
                <span
                  className="stack-group-title"
                  style={{ "--group-color": group.color }}
                >
                  {group.title}
                </span>
                <div className="chip-row">
                  {group.skills.slice(0, 4).map((skill) => (
                    <span className="chip chip-small" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="text-link"
            onClick={() => onOpenFile("skills.json")}
          >
            See full skills
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="toolbox-card toolbox-cta">
          <span className="eyebrow">Contact</span>
          <h2>Let’s work together</h2>
          <p>
            I’m looking for opportunities where I can contribute, learn fast,
            and build useful products. If my work feels like a good fit, I’d
            love to hear from you.
          </p>
          <div className="cta-actions">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              <Mail size={16} />
              Email me
            </a>
            <a
              className="btn btn-secondary"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
          </div>
          <div className="cta-meta">
            <span>
              <span className="status-dot" /> {profile.availability}
            </span>
            <span>{profile.location}</span>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <span>Built by {profile.name} · React + Vite</span>
        <span className="home-footer-dim">
          Static portfolio, Made by sourenroy-in.
        </span>
      </footer>
    </article>
  );
}
