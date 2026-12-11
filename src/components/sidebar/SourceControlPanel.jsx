/*
 * What: Pretend changed files, commit box, recent commits and discard actions.
 * Why it exists: Fills the Source Control icon with real interactions without touching a real repository.
 */

import {
  Check,
  GitBranch,
  GitCommitHorizontal,
  MoreHorizontal,
  RefreshCw,
  RotateCcw,
  Trash2,
} from "lucide-react";
import FileIcon from "../FileIcon.jsx";

export default function SourceControlPanel({
  changes,
  commitMessage,
  onCommitMessage,
  onCommit,
  commitError,
  recentCommits,
  onOpenFile,
  onDiscard,
  onDiscardAll,
  onNotify,
}) {
  return (
    <section className="sidebar-panel" aria-label="Source Control">
      <div className="sidebar-head">
        <span className="sidebar-title">Source Control</span>
        <div className="sidebar-actions">
          <button
            type="button"
            className="icon-button small"
            onClick={() =>
              onNotify("Repository refreshed — 3 local changes found.")
            }
            aria-label="Refresh"
            data-tooltip="Refresh"
          >
            <RefreshCw size={13} />
          </button>
          <button
            type="button"
            className="icon-button small"
            onClick={() =>
              onNotify(
                "Source control options: commit, discard or open a changed file.",
              )
            }
            aria-label="More Actions"
            data-tooltip="More Actions…"
          >
            <MoreHorizontal size={14} />
          </button>
        </div>
      </div>

      <div className="sidebar-scroll">
        <div className="scm-branch">
          <GitBranch size={14} />
          <span>main</span>
          <span className="scm-ahead">↑1</span>
          <span className="scm-sync">Synced</span>
        </div>

        <div className="scm-commit-box">
          <textarea
            rows={3}
            value={commitMessage}
            onChange={(event) => onCommitMessage(event.target.value)}
            onKeyDown={(event) => {
              if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
                event.preventDefault();
                onCommit();
              }
            }}
            placeholder="Message (Ctrl+Enter to commit)"
            aria-label="Commit message"
          />
          <button
            type="button"
            className="scm-commit-button"
            onClick={onCommit}
            disabled={changes.length === 0}
            title="Commit changes"
            aria-label="Commit changes"
          >
            <Check size={15} />
          </button>
        </div>
        {commitError && (
          <p className="scm-error" role="alert">
            {commitError}
          </p>
        )}

        <div className="scm-section-head">
          <span>
            Changes <span className="section-count">{changes.length}</span>
          </span>
          {changes.length > 0 && (
            <button
              type="button"
              className="icon-button small"
              onClick={onDiscardAll}
              aria-label="Discard all changes"
              data-tooltip="Discard All Changes"
            >
              <RotateCcw size={13} />
            </button>
          )}
        </div>

        {changes.length === 0 ? (
          <div className="scm-clean">
            <Check size={15} />
            <div>
              <strong>Working tree clean</strong>
              <p>All changes are committed on main.</p>
            </div>
          </div>
        ) : (
          <div className="scm-changes">
            {changes.map((change) => {
              const name = change.path.split("/").pop();
              const folder = change.path.includes("/")
                ? change.path.slice(0, change.path.lastIndexOf("/"))
                : "";
              return (
                <div className="scm-row" key={change.path}>
                  <button
                    type="button"
                    className="scm-row-main"
                    onClick={() => onOpenFile(change.path)}
                  >
                    <FileIcon
                      icon={
                        change.path.endsWith(".md")
                          ? "md"
                          : change.path.endsWith(".json")
                            ? "json"
                            : change.path === ".env"
                              ? "env"
                              : "js"
                      }
                      size={14}
                    />
                    <span className="scm-name">{name}</span>
                    {folder && <span className="scm-folder">{folder}</span>}
                  </button>
                  <span
                    className={`git-letter git-${change.status.toLowerCase()}`}
                    title={change.status === "M" ? "Modified" : "Untracked"}
                  >
                    {change.status}
                  </span>
                  <button
                    type="button"
                    className="scm-discard"
                    onClick={() => onDiscard(change.path)}
                    aria-label={`Discard changes in ${name}`}
                    title="Discard changes"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        <div className="scm-section-head scm-commits-head">
          <span>Recent commits</span>
        </div>
        <div className="scm-commits">
          {recentCommits.map((commit) => (
            <div
              className="scm-commit"
              key={`${commit.hash}-${commit.message}`}
            >
              <GitCommitHorizontal size={14} />
              <div>
                <span>{commit.message}</span>
                <small>
                  {commit.hash} · {commit.time}
                </small>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="scm-foot"
        onClick={() =>
          onNotify(
            "This repository is a portfolio demo — commits are stored in the browser session only.",
          )
        }
      >
        <GitBranch size={12} /> main · portfolio repository
      </button>
    </section>
  );
}
