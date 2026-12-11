/*
 * What: Searchable list of installed tools with ratings and version labels.
 * Why it exists: Shows the developer stack in a familiar VS Code view instead of a plain skills list.
 */

import { useState } from "react";
import {
  Atom,
  Braces,
  Check,
  Database,
  Hexagon,
  Search,
  Server,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { extensions } from "../../data/content.js";

const ICONS = {
  react: Atom,
  node: Hexagon,
  mongodb: Database,
  express: Server,
  typescript: Braces,
  prettier: Sparkles,
};

export default function ExtensionsPanel({ onNotify }) {
  const [query, setQuery] = useState("");
  const filtered = extensions.filter((extension) =>
    `${extension.name} ${extension.description}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );

  return (
    <section className="sidebar-panel" aria-label="Extensions">
      <div className="sidebar-head">
        <span className="sidebar-title">Extensions</span>
        <div className="sidebar-actions">
          <button
            type="button"
            className="icon-button small"
            onClick={() =>
              onNotify(
                "All six extensions are already installed for this workspace.",
              )
            }
            aria-label="Filter extensions"
            data-tooltip="Filter Extensions"
          >
            <Star size={14} />
          </button>
        </div>
      </div>

      <div className="search-controls extension-search">
        <div className="search-box">
          <Search size={14} />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search extensions"
            aria-label="Search extensions"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear extension search"
            >
              <X size={13} />
            </button>
          )}
        </div>
      </div>

      <div className="sidebar-scroll">
        <div className="extensions-group-head">
          <span>Installed</span>
          <span className="section-count">{filtered.length}</span>
        </div>

        {filtered.length === 0 && (
          <p className="sidebar-empty">No extensions match “{query}”.</p>
        )}

        {filtered.map((extension) => {
          const Icon = ICONS[extension.icon] || Sparkles;
          return (
            <button
              type="button"
              className="extension-row"
              key={extension.id}
              onClick={() =>
                onNotify(
                  `${extension.name} is part of this portfolio's skill set.`,
                )
              }
            >
              <span
                className="extension-icon"
                style={{ "--ext-color": extension.color }}
              >
                <Icon size={18} />
              </span>
              <span className="extension-body">
                <span className="extension-title">
                  {extension.name}
                  <small>v{extension.version}</small>
                </span>
                <span className="extension-desc">{extension.description}</span>
                <span className="extension-stats">
                  <Star size={10} fill="currentColor" /> {extension.rating} ·{" "}
                  {extension.installs} installs
                </span>
              </span>
              <span className="extension-installed" title="Installed">
                <Check size={13} />
              </span>
            </button>
          );
        })}

        <div className="extensions-note">
          These extensions map to the tools I use day to day. The list is part
          of the portfolio content, not a live marketplace.
        </div>
      </div>

      <div className="explorer-foot">
        <Check size={11} />6 extensions installed
      </div>
    </section>
  );
}
