/*
 * What: One project detail page with story, features, metrics, generated code and a pager.
 * Why it exists: One shared component avoids duplicating the same layout six times.
 */

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Github,
  LayoutGrid,
} from "lucide-react";
import projects, { projectCode } from "../../data/projects.js";
import CodeBlock from "../CodeBlock.jsx";
import ProjectArt from "../ProjectArt.jsx";

export default function ProjectView({
  project,
  onOpenProject,
  onOpenProjectsFolder,
}) {
  const index = projects.findIndex((item) => item.id === project.id);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="md-view project-view">
      <div className="project-kicker">
        <span className="project-kicker-path">
          src/projects/{project.id}.js
        </span>
        <span
          className={`status-pill status-${project.status.toLowerCase().replace(/\s+/g, "-")}`}
        >
          <span className="status-dot" />
          {project.status}
        </span>
      </div>

      <header className="project-hero">
        <div className="project-hero-copy">
          <span className="eyebrow">
            {project.year} · {project.role}
          </span>
          <h1>{project.name}</h1>
          <p className="project-tagline">{project.tagline}</p>
          <p className="project-blurb">{project.blurb}</p>

          <div className="project-actions">
            {project.demo && (
              <a
                className="btn btn-primary"
                href={project.demo}
                target="_blank"
                rel="noreferrer noopener"
              >
                Live demo
                <ArrowUpRight size={16} />
              </a>
            )}
            <a
              className={`btn ${project.demo ? "btn-secondary" : "btn-primary"}`}
              href={project.source}
              target="_blank"
              rel="noreferrer noopener"
            >
              <Github size={16} />
              View on GitHub
            </a>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onOpenProjectsFolder}
            >
              <LayoutGrid size={15} />
              All projects
            </button>
          </div>

          <div className="chip-row project-tech">
            {project.tech.map((tech) => (
              <span className="chip" key={tech}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        <ProjectArt project={project} size="large" />
      </header>

      <div className="project-metrics">
        {project.metrics.map((metric) => (
          <div className="metric" key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </div>

      <div className="project-detail-grid">
        <section className="panel-card project-story">
          <span className="eyebrow">The build</span>
          <h2>How it came together</h2>
          <p>{project.description}</p>
          <h3>What makes it useful</h3>
          <ul className="feature-list">
            {project.features.map((feature) => (
              <li key={feature}>
                <span className="feature-check">
                  <Check size={12} />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </section>

        <aside className="panel-card project-facts">
          <span className="eyebrow">At a glance</span>
          <h2>Project details</h2>
          <dl>
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{project.status}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd className="fact-stack">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </dd>
            </div>
          </dl>
          <div className="fact-links">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer noopener">
                <ArrowUpRight size={14} /> Visit the live site
              </a>
            )}
            <a href={project.source} target="_blank" rel="noreferrer noopener">
              <Github size={14} /> Read the source
            </a>
          </div>
        </aside>
      </div>

      <section className="project-code-section">
        <div className="section-heading section-heading-tight">
          <div>
            <span className="eyebrow">Behind the card</span>
            <h2>The project object</h2>
          </div>
          <span className="section-note">
            This file powers the page you are reading.
          </span>
        </div>
        <CodeBlock
          code={projectCode(project)}
          filename={`src/projects/${project.id}.js`}
          showHeader
          language="js"
        />
      </section>

      <nav className="project-pager" aria-label="Project navigation">
        <button
          type="button"
          className="pager-link pager-prev"
          onClick={() => onOpenProject(previous.id)}
        >
          <ArrowLeft size={16} />
          <span>
            <small>Previous</small>
            <strong>{previous.name}</strong>
          </span>
        </button>
        <button
          type="button"
          className="pager-link pager-all"
          onClick={onOpenProjectsFolder}
        >
          <LayoutGrid size={15} />
          All projects
        </button>
        <button
          type="button"
          className="pager-link pager-next"
          onClick={() => onOpenProject(next.id)}
        >
          <span>
            <small>Next</small>
            <strong>{next.name}</strong>
          </span>
          <ArrowRight size={16} />
        </button>
      </nav>
    </article>
  );
}
