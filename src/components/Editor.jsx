/*
 * What: Tab strip, breadcrumbs and selection of the page shown in the editor area.
 * Why it exists: The editor is the stage; central page selection lets App.jsx control it with a single path.
 */

import { useEffect, useRef, useState } from "react";
import {
  Braces,
  ChevronRight,
  Copy,
  Ellipsis,
  FolderOpen,
  SplitSquareHorizontal,
  X,
} from "lucide-react";
import { fileLabel, fileMeta, projectForPath } from "../data/fileTree.js";
import { projectById } from "../data/projects.js";
import FileIcon from "./FileIcon.jsx";
import HomeView from "./views/HomeView.jsx";
import ProjectsView from "./views/ProjectsView.jsx";
import ProjectView from "./views/ProjectView.jsx";
import AboutView from "./views/AboutView.jsx";
import ContactView from "./views/ContactView.jsx";
import CodeFileView from "./views/CodeFileView.jsx";
import EmptyEditor from "./views/EmptyEditor.jsx";

export default function Editor({
  openTabs,
  activePath,
  changes,
  theme,
  onOpenFile,
  onOpenProject,
  onCloseTab,
  onCloseOthers,
  onCloseAll,
  onOpenProjectsFolder,
  onNotify,
  onTabContextMenu,
  onAction,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const close = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target))
        setMenuOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [menuOpen]);

  const dirtyPaths = new Set(changes.map((item) => item.path));
  const meta = fileMeta(activePath);
  const pathSegments = activePath ? activePath.split("/") : [];

  const renderContent = () => {
    const projectId = projectForPath(activePath);
    if (projectId) {
      const project = projectById(projectId);
      if (project) {
        return (
          <ProjectView
            project={project}
            onOpenProject={(id) => onOpenFile(`src/projects/${id}.js`)}
            onOpenProjectsFolder={onOpenProjectsFolder}
          />
        );
      }
    }

    if (activePath === "README.md") {
      return (
        <HomeView
          onOpenFile={onOpenFile}
          onOpenProject={(id) => onOpenFile(`src/projects/${id}.js`)}
          onOpenProjectsFolder={onOpenProjectsFolder}
        />
      );
    }

    if (activePath === "projects.md") {
      return (
        <ProjectsView
          onOpenProject={(id) => onOpenFile(`src/projects/${id}.js`)}
        />
      );
    }

    if (activePath === "about.md") return <AboutView onOpenFile={onOpenFile} />;
    if (activePath === "contact.md") return <ContactView onNotify={onNotify} />;

    return <CodeFileView path={activePath} theme={theme} />;
  };

  if (openTabs.length === 0) {
    return (
      <main className="editor editor-empty">
        <EmptyEditor
          onOpenReadme={() => onOpenFile("README.md")}
          onAction={(action) => {
            if (action === "command") onAction("palette");
            if (action === "quickopen") onAction("quickopen");
            if (action === "search") onAction("view:search");
            if (action === "terminal") onAction("togglePanel");
            if (action === "debug") onAction("debug");
          }}
        />
      </main>
    );
  }

  return (
    <main className="editor">
      <div className="tabs-bar">
        <div className="tabs-scroll" role="tablist" aria-label="Open editors">
          {openTabs.map((path) => {
            const tabMeta = fileMeta(path);
            const isActive = path === activePath;
            const dirty = dirtyPaths.has(path);
            return (
              <div
                key={path}
                className={`tab ${isActive ? "is-active" : ""}`}
                role="presentation"
                onContextMenu={(event) => {
                  event.preventDefault();
                  onTabContextMenu(event, path);
                }}
              >
                <button
                  type="button"
                  className="tab-main"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onOpenFile(path)}
                  onAuxClick={(event) => {
                    if (event.button === 1) onCloseTab(path);
                  }}
                  title={path}
                >
                  <FileIcon icon={tabMeta.icon} size={14} />
                  <span>{fileLabel(path)}</span>
                </button>
                {dirty && <span className="tab-dirty" title="Modified" />}
                <button
                  type="button"
                  className="tab-close"
                  onClick={(event) => {
                    event.stopPropagation();
                    onCloseTab(path);
                  }}
                  aria-label={`Close ${fileLabel(path)}`}
                >
                  <X size={12} />
                </button>
              </div>
            );
          })}
        </div>

        <div className="tabs-actions" ref={menuRef}>
          <button
            type="button"
            className="icon-button small"
            onClick={() =>
              onNotify(
                "Split editor is not available in this single-pane portfolio.",
              )
            }
            aria-label="Split editor"
            data-tooltip="Split Editor"
          >
            <SplitSquareHorizontal size={14} />
          </button>
          <button
            type="button"
            className={`icon-button small ${menuOpen ? "is-active" : ""}`}
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Editor actions"
            data-tooltip="More Actions…"
            aria-haspopup="true"
            aria-expanded={menuOpen}
          >
            <Ellipsis size={15} />
          </button>
          {menuOpen && (
            <div className="tab-menu" role="menu">
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onCloseAll();
                }}
              >
                Close All Editors
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onCloseOthers();
                }}
              >
                Close Others
              </button>
              <div className="menu-divider" />
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  navigator.clipboard?.writeText(activePath);
                  onNotify("Path copied to the clipboard.");
                }}
              >
                <Copy size={13} /> Copy Path
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onAction("palette");
                }}
              >
                Command Palette…
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onAction("theme");
                }}
              >
                Toggle Theme
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="breadcrumbs" aria-label="File path">
        <FolderOpen size={13} className="crumb-root-icon" />
        <span className="crumb crumb-root">souren-roy</span>
        {pathSegments.map((segment, index) => (
          <span className="crumb-group" key={`${segment}-${index}`}>
            <ChevronRight size={12} className="crumb-sep" />
            {index === pathSegments.length - 1 ? (
              <span className="crumb crumb-file">
                <FileIcon icon={meta.icon} size={13} />
                {segment}
                {meta.icon !== "md" && (
                  <Braces size={11} className="crumb-symbol" />
                )}
              </span>
            ) : (
              <span className="crumb">{segment}</span>
            )}
          </span>
        ))}
      </div>

      <div className="editor-scroll" key={activePath}>
        {renderContent()}
      </div>
    </main>
  );
}
