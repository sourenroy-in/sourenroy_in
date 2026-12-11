/*
 * What: Recursive folder tree with expand, collapse, open-file and context-menu actions.
 * Why it exists: The default view and main browsing route; recursion handles nested folders cleanly.
 */

import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  FilePlus2,
  FolderPlus,
  MoreHorizontal,
  RefreshCw,
  X,
} from "lucide-react";
import { fileTree } from "../../data/fileTree.js";
import FileIcon from "../FileIcon.jsx";

function TreeRow({
  node,
  depth,
  expanded,
  onToggle,
  onOpen,
  activePath,
  changes,
  onFileContextMenu,
  onNotify,
}) {
  const isFolder = node.type === "folder";
  const isOpen = expanded[node.path];
  const change = !isFolder
    ? changes.find((item) => item.path === node.path)
    : null;

  if (isFolder) {
    return (
      <div>
        <button
          type="button"
          className={`tree-row ${node.root ? "tree-root" : ""}`}
          style={{ paddingLeft: 8 + depth * 12 }}
          onClick={() => onToggle(node.path)}
          role="treeitem"
          aria-expanded={Boolean(isOpen)}
        >
          <span className={`tree-chevron ${isOpen ? "is-open" : ""}`}>
            {isOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
          </span>
          <FileIcon icon="folder" open={isOpen} size={15} />
          <span className="tree-label">{node.name}</span>
        </button>
        {isOpen &&
          node.children?.map((child) => (
            <TreeRow
              key={child.path || child.name}
              node={child}
              depth={depth + 1}
              expanded={expanded}
              onToggle={onToggle}
              onOpen={onOpen}
              activePath={activePath}
              changes={changes}
              onFileContextMenu={onFileContextMenu}
              onNotify={onNotify}
            />
          ))}
      </div>
    );
  }

  return (
    <button
      type="button"
      className={`tree-row tree-file ${activePath === node.path ? "is-active" : ""}`}
      style={{ paddingLeft: 8 + depth * 12 }}
      onClick={() => onOpen(node.path)}
      onContextMenu={(event) => {
        event.preventDefault();
        onFileContextMenu(event, node);
      }}
      role="treeitem"
      title={node.path}
    >
      <span className="tree-chevron is-leaf" />
      <FileIcon icon={node.icon} size={15} />
      <span className="tree-label">{node.name}</span>
      {change && (
        <span
          className={`git-letter git-${change.status.toLowerCase()}`}
          title={change.status === "M" ? "Modified" : "Untracked"}
        >
          {change.status}
        </span>
      )}
    </button>
  );
}

export default function ExplorerPanel({
  expandedFolders,
  onToggleFolder,
  onCollapseAll,
  openTabs,
  activePath,
  onOpenFile,
  onCloseTab,
  changes,
  onFileContextMenu,
  onNotify,
}) {
  const [openEditorsVisible, setOpenEditorsVisible] = useState(true);
  const [rootVisible, setRootVisible] = useState(true);

  const refresh = () =>
    onNotify("Explorer refreshed — everything is up to date.");

  return (
    <section className="sidebar-panel" aria-label="Explorer">
      <div className="sidebar-head">
        <span className="sidebar-title">Explorer</span>
        <div className="sidebar-actions">
          <button
            type="button"
            className="icon-button small"
            onClick={() =>
              onNotify("New files are disabled in this read-only portfolio.")
            }
            aria-label="New File"
            data-tooltip="New File…"
          >
            <FilePlus2 size={14} />
          </button>
          <button
            type="button"
            className="icon-button small"
            onClick={() =>
              onNotify(
                "The project tree is curated, so new folders are disabled.",
              )
            }
            aria-label="New Folder"
            data-tooltip="New Folder…"
          >
            <FolderPlus size={14} />
          </button>
          <button
            type="button"
            className="icon-button small"
            onClick={refresh}
            aria-label="Refresh Explorer"
            data-tooltip="Refresh"
          >
            <RefreshCw size={13} />
          </button>
          <button
            type="button"
            className="icon-button small"
            onClick={onCollapseAll}
            aria-label="Collapse Folders"
            data-tooltip="Collapse All"
          >
            <ChevronsDownUp size={14} />
          </button>
          <button
            type="button"
            className="icon-button small"
            onClick={() =>
              onNotify("Explorer options: right-click any file for actions.")
            }
            aria-label="More Actions"
            data-tooltip="More Actions…"
          >
            <MoreHorizontal size={14} />
          </button>
        </div>
      </div>

      <div className="sidebar-scroll">
        <div className="explorer-section">
          <button
            type="button"
            className="section-toggle"
            onClick={() => setOpenEditorsVisible((value) => !value)}
            aria-expanded={openEditorsVisible}
          >
            <span
              className={`tree-chevron ${openEditorsVisible ? "is-open" : ""}`}
            >
              {openEditorsVisible ? (
                <ChevronDown size={13} />
              ) : (
                <ChevronRight size={13} />
              )}
            </span>
            <span>Open Editors</span>
            <span className="section-count">{openTabs.length}</span>
          </button>
          {openEditorsVisible && (
            <div className="open-editors">
              {openTabs.length === 0 && (
                <p className="sidebar-empty">No editors open.</p>
              )}
              {openTabs.map((path) => (
                <div
                  key={path}
                  className={`open-editor-row ${activePath === path ? "is-active" : ""}`}
                >
                  <button
                    type="button"
                    className="open-editor-main"
                    onClick={() => onOpenFile(path)}
                  >
                    <FileIcon
                      icon={
                        path.endsWith(".json")
                          ? "json"
                          : path.endsWith(".md")
                            ? "md"
                            : "js"
                      }
                      size={14}
                    />
                    <span>{path.split("/").pop()}</span>
                  </button>
                  <button
                    type="button"
                    className="open-editor-close"
                    onClick={() => onCloseTab(path)}
                    aria-label={`Close ${path.split("/").pop()}`}
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="explorer-section">
          <button
            type="button"
            className="section-toggle"
            onClick={() => setRootVisible((value) => !value)}
            aria-expanded={rootVisible}
          >
            <span className={`tree-chevron ${rootVisible ? "is-open" : ""}`}>
              {rootVisible ? (
                <ChevronDown size={13} />
              ) : (
                <ChevronRight size={13} />
              )}
            </span>
            <span>Workspace</span>
          </button>
          {rootVisible && (
            <div
              className="explorer-tree"
              role="tree"
              aria-label="Portfolio files"
            >
              {fileTree.map((node) => (
                <TreeRow
                  key={node.path || node.name}
                  node={node}
                  depth={0}
                  expanded={expandedFolders}
                  onToggle={onToggleFolder}
                  onOpen={onOpenFile}
                  activePath={activePath}
                  changes={changes}
                  onFileContextMenu={onFileContextMenu}
                  onNotify={onNotify}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="explorer-foot">
        <span className="status-dot" />
        MERN portfolio · Souren Roy
      </div>
    </section>
  );
}
