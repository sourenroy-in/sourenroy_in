/*
 * What: Builds a search index from the data files and shows matching files and lines.
 * Why it exists: Makes the whole portfolio searchable, with results that never go stale.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import projects from "../../data/projects.js";
import {
  education,
  experience,
  funFacts,
  profile,
  skillGroups,
} from "../../data/content.js";
import FileIcon from "../FileIcon.jsx";

const buildDocs = () => {
  const docs = projects.map((project) => ({
    path: `src/projects/${project.id}.js`,
    icon: "react",
    lines: [
      `${project.name} — ${project.tagline}`,
      project.blurb,
      project.description,
      `Stack: ${project.tech.join(", ")}`,
      ...project.features,
      `Role: ${project.role} · Year ${project.year} · ${project.status}`,
    ],
  }));

  docs.push({
    path: "README.md",
    icon: "md",
    lines: [
      `${profile.name} — ${profile.role}`,
      profile.tagline,
      profile.intro,
      `${profile.availability} · ${profile.location}`,
      `Stack: React, Node.js, Express, MongoDB`,
    ],
  });
  docs.push({
    path: "about.md",
    icon: "md",
    lines: [
      ...profile.bio,
      ...experience.map(
        (job) =>
          `${job.role} at ${job.company} (${job.period}) — ${job.description}`,
      ),
      `${education.degree}, ${education.school} (${education.period})`,
      ...funFacts,
    ],
  });
  docs.push({
    path: "skills.json",
    icon: "json",
    lines: skillGroups.map(
      (group) => `${group.title}: ${group.skills.join(", ")}`,
    ),
  });
  docs.push({
    path: "contact.md",
    icon: "md",
    lines: [
      `Email ${profile.email}`,
      `${profile.availability} · ${profile.location} · ${profile.timezone}`,
      ...profile.socials.map((social) => `${social.label}: ${social.handle}`),
    ],
  });
  docs.push({
    path: "src/data/projects.js",
    icon: "js",
    lines: projects.map(
      (project) =>
        `${project.id}: ${project.name}, ${project.year}, ${project.tech.join(", ")}`,
    ),
  });
  docs.push({
    path: "package.json",
    icon: "json",
    lines: [
      "Scripts: dev, build, preview, start",
      "Dependencies: React, Express, Mongoose, lucide-react",
      "Dev dependencies: Vite, plugin-react",
    ],
  });
  docs.push({
    path: "server/index.js",
    icon: "js",
    lines: [
      "Express API serving /api/projects",
      "MongoDB connection with seed data fallback",
      "Serves the built portfolio from dist",
    ],
  });
  docs.push({
    path: "server/models/Project.js",
    icon: "js",
    lines: [
      "Mongoose Project schema",
      "Fields: name, tagline, year, status, tech, features, links",
    ],
  });

  return docs.map((doc) => ({
    ...doc,
    title: doc.path.split("/").pop(),
    textLines: doc.lines.map((text, index) => ({ text, line: index + 1 })),
  }));
};

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function Highlight({ text, regex }) {
  const safeRegex = new RegExp(
    regex.source,
    regex.flags.includes("g") ? regex.flags : `${regex.flags}g`,
  );
  const parts = [];
  let last = 0;
  let match;
  while ((match = safeRegex.exec(text)) !== null) {
    if (match[0].length === 0) {
      safeRegex.lastIndex += 1;
      continue;
    }
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(<mark key={`${match.index}-${parts.length}`}>{match[0]}</mark>);
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export default function SearchPanel({ onOpenFile, onNotify, seedQuery = "" }) {
  const [query, setQuery] = useState(seedQuery);
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [wholeWord, setWholeWord] = useState(false);
  const [useRegex, setUseRegex] = useState(false);
  const inputRef = useRef(null);
  const docs = useMemo(buildDocs, []);

  useEffect(() => {
    if (!seedQuery) return;
    setQuery(seedQuery);
    inputRef.current?.focus();
  }, [seedQuery]);

  const matcher = useMemo(() => {
    if (!query.trim()) return { regex: null, error: "" };
    try {
      const flags = caseSensitive ? "g" : "gi";
      let source = useRegex ? query : escapeRegExp(query);
      if (wholeWord && !useRegex) source = `\\b${source}\\b`;
      return { regex: new RegExp(source, flags), error: "" };
    } catch {
      return { regex: null, error: "That regular expression is not valid." };
    }
  }, [query, caseSensitive, wholeWord, useRegex]);

  const groups = useMemo(() => {
    if (!matcher.regex) return [];
    return docs
      .map((doc) => {
        const matches = [];
        doc.textLines.forEach((line) => {
          matcher.regex.lastIndex = 0;
          if (matcher.regex.test(line.text)) matches.push(line);
        });
        return { ...doc, matches: matches.slice(0, 3) };
      })
      .filter((doc) => doc.matches.length > 0);
  }, [docs, matcher.regex]);

  const totalMatches = groups.reduce(
    (sum, group) => sum + group.matches.length,
    0,
  );
  const quickSearches = ["React", "MongoDB", "realtime", "dashboard"];

  return (
    <section className="sidebar-panel" aria-label="Search">
      <div className="sidebar-head">
        <span className="sidebar-title">Search</span>
        <div className="sidebar-actions">
          <button
            type="button"
            className="icon-button small"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            data-tooltip="Clear Search"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      <div className="search-controls">
        <div className={`search-box ${matcher.error ? "has-error" : ""}`}>
          <Search size={14} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the portfolio"
            aria-label="Search the portfolio"
            autoFocus
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search input"
            >
              <X size={13} />
            </button>
          )}
        </div>
        <div className="search-toggles">
          <button
            type="button"
            className={caseSensitive ? "is-on" : ""}
            onClick={() => setCaseSensitive((value) => !value)}
            aria-pressed={caseSensitive}
            title="Match Case"
          >
            Aa
          </button>
          <button
            type="button"
            className={wholeWord ? "is-on" : ""}
            onClick={() => setWholeWord((value) => !value)}
            aria-pressed={wholeWord}
            title="Match Whole Word"
          >
            ab
          </button>
          <button
            type="button"
            className={useRegex ? "is-on" : ""}
            onClick={() => setUseRegex((value) => !value)}
            aria-pressed={useRegex}
            title="Use Regular Expression"
          >
            .*
          </button>
        </div>
      </div>

      <div className="search-summary">
        {matcher.error
          ? matcher.error
          : query
            ? `${totalMatches} ${totalMatches === 1 ? "result" : "results"} in ${groups.length} ${groups.length === 1 ? "file" : "files"}`
            : "Type to search projects, skills and pages."}
      </div>

      <div className="sidebar-scroll search-results">
        {!query && (
          <div className="search-empty">
            <p>Try a project, a technology or a phrase.</p>
            <div className="quick-search-chips">
              {quickSearches.map((term) => (
                <button
                  type="button"
                  key={term}
                  onClick={() => {
                    setQuery(term);
                    inputRef.current?.focus();
                  }}
                >
                  {term}
                </button>
              ))}
            </div>
            <p className="search-tip">
              Tip: the toggles above change how matching works, just like in an
              editor.
            </p>
          </div>
        )}

        {query && !matcher.error && groups.length === 0 && (
          <div className="search-empty">
            <p>No results for “{query}”.</p>
            <button
              type="button"
              className="text-link"
              onClick={() => setQuery("")}
            >
              Clear the search
            </button>
          </div>
        )}

        {groups.map((group) => (
          <div className="search-file" key={group.path}>
            <div className="search-file-head">
              <ChevronDown size={12} />
              <FileIcon icon={group.icon} size={14} />
              <span className="search-file-name">{group.title}</span>
              <span className="search-file-count">{group.matches.length}</span>
            </div>
            <div className="search-file-path">{group.path}</div>
            {group.matches.map((match) => (
              <button
                type="button"
                className="search-match"
                key={`${group.path}-${match.line}`}
                onClick={() => onOpenFile(group.path)}
                title={`Open ${group.path}`}
              >
                <span className="search-line">{match.line}</span>
                <span className="search-match-text">
                  <Highlight text={match.text} regex={matcher.regex} />
                </span>
              </button>
            ))}
          </div>
        ))}
      </div>

      <button
        type="button"
        className="search-advanced"
        onClick={() =>
          onNotify(
            "Search already covers every page, project and skill in the portfolio.",
          )
        }
      >
        Search across the whole workspace
      </button>
    </section>
  );
}
