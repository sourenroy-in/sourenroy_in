/*
 * What: Blue status strip showing branch, changes, problems, file language, theme toggle and debug control.
 * Why it exists: A live status bar anchors the VS Code look and reflects real app state.
 */

import {
  AlertTriangle,
  Bell,
  CircleStop,
  GitBranch,
  Moon,
  RadioTower,
  RotateCw,
  Smile,
  Sun,
  XCircle,
} from "lucide-react";
import { fileMeta } from "../data/fileTree.js";
import { profile } from "../data/content.js";

export default function StatusBar({
  activePath,
  changesCount,
  debugging,
  theme,
  onToggleTheme,
  onShowGit,
  onOpenProblems,
  onStopDebug,
  onNotify,
}) {
  const meta = activePath ? fileMeta(activePath) : { language: "Plain Text" };
  const hasTabs = Boolean(activePath);

  return (
    <footer
      className={`status-bar ${debugging ? "is-debugging" : ""}`}
      aria-label="Status bar"
    >
      <div className="status-left">
        <button
          type="button"
          className="status-item status-remote"
          onClick={() => onNotify("Static portfolio — ready for GitHub Pages.")}
        >
          <RadioTower size={13} />
          <span>static</span>
        </button>
        <button
          type="button"
          className="status-item"
          onClick={onShowGit}
          title="Source control"
        >
          <GitBranch size={13} />
          <span>main</span>
          {changesCount > 0 && (
            <span className="status-sync-count">{changesCount}</span>
          )}
        </button>
        <button
          type="button"
          className="status-item"
          onClick={() =>
            onNotify("Everything is synced with the project repository.")
          }
          title="Synchronize changes"
        >
          <RotateCw size={12} />
        </button>
        <button
          type="button"
          className="status-item"
          onClick={onOpenProblems}
          title="No problems"
        >
          <XCircle size={13} />
          <span>0</span>
        </button>
        <button
          type="button"
          className="status-item"
          onClick={onOpenProblems}
          title="No warnings"
        >
          <AlertTriangle size={13} />
          <span>0</span>
        </button>
        {debugging && (
          <button
            type="button"
            className="status-item status-debug"
            onClick={onStopDebug}
            title="Stop debugging"
          >
            <CircleStop size={13} />
            <span>Debugging</span>
          </button>
        )}
      </div>

      <div className="status-right">
        {hasTabs && (
          <>
            <span className="status-item status-plain">Ln 12, Col 34</span>
            <span className="status-item status-plain status-optional">
              Spaces: 2
            </span>
            <span className="status-item status-plain status-optional">
              UTF-8
            </span>
            <span className="status-item status-plain status-optional">LF</span>
          </>
        )}
        <button
          type="button"
          className="status-item status-language"
          onClick={() =>
            onNotify(`${meta.language} · syntax highlighting is built in.`)
          }
        >
          {meta.language}
        </button>
        <button
          type="button"
          className="status-item status-theme"
          onClick={onToggleTheme}
          aria-label={
            theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
          }
          title={
            theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
          }
        >
          {theme === "dark" ? <Sun size={13} /> : <Moon size={13} />}
        </button>
        <button
          type="button"
          className="status-item"
          onClick={() =>
            onNotify(`No new notifications. ${profile.availability}.`)
          }
          aria-label="Notifications"
        >
          <Bell size={13} />
        </button>
        <button
          type="button"
          className="status-item status-plain status-optional"
          onClick={() =>
            onNotify("Thanks for visiting. Feedback is always welcome.")
          }
          aria-label="Feedback"
        >
          <Smile size={13} />
        </button>
      </div>
    </footer>
  );
}
