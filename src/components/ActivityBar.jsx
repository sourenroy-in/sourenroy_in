/*
 * What: The far-left icon rail for the five views, with settings and account buttons.
 * Why it exists: A dedicated navigation strip mirrors VS Code and keeps the editor area free for content.
 */

import { Blocks, Bug, Files, GitBranch, Search, Settings } from "lucide-react";

const logoSrc = `${import.meta.env.BASE_URL}icon.png`;

const ITEMS = [
  { id: "explorer", label: "Explorer", icon: Files, accel: "Ctrl+Shift+E" },
  { id: "search", label: "Search", icon: Search, accel: "Ctrl+Shift+F" },
  {
    id: "scm",
    label: "Source Control",
    icon: GitBranch,
    accel: "Ctrl+Shift+G",
    badge: "scm",
  },
  { id: "debug", label: "Run and Debug", icon: Bug, accel: "Ctrl+Shift+D" },
  {
    id: "extensions",
    label: "Extensions",
    icon: Blocks,
    accel: "Ctrl+Shift+X",
  },
];

export default function ActivityBar({
  activeView,
  sidebarVisible,
  changesCount,
  debugging,
  onSelectView,
  onOpenSettings,
  onOpenAbout,
}) {
  return (
    <nav className="activity-bar" aria-label="Side actions">
      <div className="activity-top">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeView === item.id && sidebarVisible;
          return (
            <button
              type="button"
              key={item.id}
              className={`activity-item ${active ? "is-active" : ""}`}
              onClick={() => onSelectView(item.id)}
              aria-label={item.label}
              aria-pressed={active}
              data-tooltip={`${item.label} (${item.accel})`}
            >
              <Icon size={23} strokeWidth={1.45} />
              {item.badge === "scm" && changesCount > 0 && (
                <span className="activity-badge">{changesCount}</span>
              )}
              {item.id === "debug" && debugging && (
                <span className="debug-pip" />
              )}
            </button>
          );
        })}
      </div>

      <div className="activity-bottom">
        <button
          type="button"
          className="activity-item activity-avatar"
          onClick={onOpenAbout}
          aria-label="Account"
          data-tooltip="Account"
        >
          <img src={logoSrc} alt="" />
        </button>
        <button
          type="button"
          className="activity-item"
          onClick={onOpenSettings}
          aria-label="Manage settings"
          data-tooltip="Manage (Settings)"
        >
          <Settings size={23} strokeWidth={1.45} />
        </button>
      </div>
    </nav>
  );
}
