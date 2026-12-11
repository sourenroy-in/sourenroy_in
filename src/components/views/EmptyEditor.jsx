/*
 * What: Welcome panel shown when all tabs are closed, with shortcut hints.
 * Why it exists: Handles a valid UI state and teaches visitors the main shortcuts.
 */

import {
  Command,
  FileSearch,
  FolderOpen,
  Play,
  Search,
  Terminal,
} from "lucide-react";

const SHORTCUT_ROWS = [
  {
    icon: Command,
    label: "Show All Commands",
    keys: ["Ctrl", "Shift", "P"],
    action: "command",
  },
  {
    icon: FileSearch,
    label: "Go to File",
    keys: ["Ctrl", "P"],
    action: "quickopen",
  },
  {
    icon: Search,
    label: "Find in Portfolio",
    keys: ["Ctrl", "Shift", "F"],
    action: "search",
  },
  {
    icon: Terminal,
    label: "Toggle Terminal",
    keys: ["Ctrl", "J"],
    action: "terminal",
  },
  { icon: Play, label: "Start Debugging", keys: ["F5"], action: "debug" },
];

export default function EmptyEditor({ onAction, onOpenReadme }) {
  return (
    <div className="empty-editor">
      <div className="empty-editor-inner">
        <div className="empty-mark" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <path
              d="M38 24 12 60l26 36 7-7-21-29 21-29-7-7Z"
              fill="currentColor"
              opacity=".9"
            />
            <path
              d="M82 24l26 36-26 36-7-7 21-29-21-29 7-7Z"
              fill="currentColor"
              opacity=".9"
            />
            <path
              d="M70 18 50 102h-9L61 18h9Z"
              fill="currentColor"
              opacity=".55"
            />
          </svg>
        </div>
        <h2>Souren Roy</h2>
        <p className="empty-subtitle">
          A portfolio workspace in the shape of a code editor.
        </p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={onOpenReadme}
        >
          <FolderOpen size={15} />
          Open README
        </button>

        <div className="empty-shortcuts">
          {SHORTCUT_ROWS.map((row) => {
            const Icon = row.icon;
            return (
              <button
                type="button"
                key={row.action}
                onClick={() => onAction(row.action)}
              >
                <span className="empty-shortcut-label">
                  <Icon size={14} /> {row.label}
                </span>
                <span className="key-combo">
                  {row.keys.map((key) => (
                    <kbd key={key}>{key}</kbd>
                  ))}
                </span>
              </button>
            );
          })}
        </div>
        <p className="empty-footnote">
          Static portfolio built with React and Vite — ready for GitHub Pages.
        </p>
      </div>
    </div>
  );
}
