/*
 * What: The full project list page with all six projects and their GitHub links.
 * Why it exists: A dedicated page for visitors who want everything in one place.
 */

import { ArrowUpRight, FolderGit2, Github, LayoutGrid } from "lucide-react";
import projects from "../../data/projects.js";
import { profile } from "../../data/content.js";

export default function ProjectsView({ onOpenProject }) {
  return (
    <article className="md-view projects-view">
      <header className="projects-head">
        <div className="projects-head-copy">
          <span className="eyebrow">projects.md</span>
          <h1>
            Every project, <span className="text-gradient">one click away</span>
            .
          </h1>
          <p>
            These are my public repositories on GitHub. Open any project to read
            the full write-up, or jump straight to the source code.
          </p>
        </div>
        <div className="projects-head-side">
          <span className="projects-count">
            <strong>{String(projects.length).padStart(2, "0")}</strong>
            <span>public repos</span>
          </span>
          <a
            className="btn btn-secondary"
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
          >
            <Github size={15} />
            GitHub profile
          </a>
        </div>
      </header>

      <div className="project-index">
        {projects.map((project, index) => (
          <div className="project-index-row" key={project.id}>
            <button
              type="button"
              className="project-index-main"
              onClick={() => onOpenProject(project.id)}
              aria-label={`Open ${project.name} project`}
            >
              <span className="project-index-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="project-index-copy">
                <span className="project-index-path">
                  <FolderGit2 size={13} />
                  src/projects/{project.id}.js
                </span>
                <span className="project-index-title">
                  {project.name}
                  <span
                    className={`status-pill status-${project.status.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <span className="status-dot" />
                    {project.status}
                  </span>
                </span>
                <span className="project-index-tagline">{project.tagline}</span>
                <span className="chip-row">
                  {project.tech.map((tech) => (
                    <span className="chip chip-small" key={tech}>
                      {tech}
                    </span>
                  ))}
                </span>
              </span>
              <span className="project-index-open">
                Open project
                <ArrowUpRight size={15} />
              </span>
            </button>

            <a
              className="project-index-source"
              href={project.source}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Open ${project.name} source on GitHub`}
            >
              <Github size={15} />
              <span>Source</span>
              <ArrowUpRight size={12} />
            </a>
          </div>
        ))}
      </div>

      <footer className="projects-foot">
        <span className="projects-foot-icon">
          <LayoutGrid size={14} />
        </span>
        <span>
          Prefer the editor? Every project also lives under
          <code> src/projects/ </code>
          in the explorer. Pick one there and the same page opens.
        </span>
      </footer>
    </article>
  );
}
