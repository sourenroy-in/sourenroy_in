/*
 * What: Central controller: shared state, menu actions, keyboard shortcuts, hash routing and layout composition.
 * Why it exists: One owner keeps tabs, sidebar, theme, terminal and overlays consistent with each other.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Copy,
  ExternalLink,
  FileSearch,
  FolderOpen,
  Link2,
  Search,
  Trash2,
} from "lucide-react";
import TitleBar from "./components/TitleBar.jsx";
import ActivityBar from "./components/ActivityBar.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Editor from "./components/Editor.jsx";
import Panel from "./components/Panel.jsx";
import StatusBar from "./components/StatusBar.jsx";
import CommandPalette from "./components/CommandPalette.jsx";
import ContextMenu from "./components/ContextMenu.jsx";
import Toast from "./components/Toast.jsx";
import { AboutDialog, ShortcutsDialog } from "./components/Dialogs.jsx";
import {
  allFiles,
  defaultExpanded,
  fileLabel,
  projectForPath,
} from "./data/fileTree.js";
import projects, { projectById } from "./data/projects.js";
import { initialChanges, profile } from "./data/content.js";

const readInitialPath = () => {
  try {
    const path = decodeURIComponent(window.location.hash.replace(/^#\/?/, ""));
    if (path && allFiles.some((file) => file.path === path)) return path;
  } catch {
    // Fall back to the README below.
  }
  return "README.md";
};

const readInitialTheme = () => {
  try {
    const saved = window.localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Use the dark theme when storage is unavailable.
  }
  return "dark";
};

const initialPath = readInitialPath();

export default function App() {
  const [theme, setTheme] = useState(readInitialTheme);
  const [activeView, setActiveView] = useState("explorer");
  const [sidebarVisible, setSidebarVisible] = useState(
    () => !window.matchMedia("(max-width: 760px)").matches,
  );
  const [openTabs, setOpenTabs] = useState([initialPath]);
  const [activePath, setActivePath] = useState(initialPath);
  const [expandedFolders, setExpandedFolders] = useState(() =>
    Object.fromEntries(defaultExpanded.map((path) => [path, true])),
  );
  const [changes, setChanges] = useState(initialChanges);
  const [gitMessage, setGitMessage] = useState("");
  const [commitError, setCommitError] = useState("");
  const [recentCommits, setRecentCommits] = useState([
    {
      hash: "8c1f2a4",
      message: "Polish project cards and links",
      time: "2 hours ago",
    },
    { hash: "b90d7e1", message: "Add interactive terminal", time: "yesterday" },
    {
      hash: "41a6c02",
      message: "Make portfolio static for GitHub Pages",
      time: "3 days ago",
    },
  ]);
  const [panelOpen, setPanelOpen] = useState(false);
  const [activePanelTab, setActivePanelTab] = useState("terminal");
  const [debugging, setDebugging] = useState(false);
  const [palette, setPalette] = useState({ open: false, mode: "commands" });
  const [dialog, setDialog] = useState(null);
  const [contextMenu, setContextMenu] = useState(null);
  const [toast, setToast] = useState(null);
  const [searchSeed, setSearchSeed] = useState("");
  const terminalRef = useRef(null);

  const notify = useCallback((message, tone = "info") => {
    setToast({ id: `${Date.now()}-${Math.random()}`, message, tone });
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta)
      meta.setAttribute("content", theme === "dark" ? "#000000" : "#fbf8ef");
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Nothing to persist.
    }
  }, [theme]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const target = activePath ? `#/${encodeURI(activePath)}` : "#";
    window.history.replaceState(null, "", target);
    document.title = activePath
      ? `${fileLabel(activePath)} — ${profile.name}`
      : `${profile.name} — ${profile.role}`;
  }, [activePath]);

  useEffect(() => {
    const onHashChange = () => {
      let path = "";
      try {
        path = decodeURIComponent(window.location.hash.replace(/^#\/?/, ""));
      } catch {
        return;
      }
      if (!path || !allFiles.some((file) => file.path === path)) return;
      setOpenTabs((current) =>
        current.includes(path) ? current : [...current, path],
      );
      setActivePath(path);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const openPalette = useCallback((mode = "commands") => {
    setPalette({ open: true, mode });
  }, []);

  const closePalette = useCallback(() => {
    setPalette((current) => ({ ...current, open: false }));
  }, []);

  const copyText = useCallback(
    async (text, message = "Copied to the clipboard.") => {
      try {
        await navigator.clipboard.writeText(text);
        notify(message, "success");
      } catch {
        const area = document.createElement("textarea");
        area.value = text;
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        area.remove();
        notify(message, "success");
      }
    },
    [notify],
  );

  const openFile = useCallback(
    (path) => {
      if (!allFiles.some((file) => file.path === path)) {
        notify(`There is no file at ${path}.`);
        return;
      }
      setOpenTabs((current) =>
        current.includes(path) ? current : [...current, path],
      );
      setActivePath(path);
      if (window.matchMedia("(max-width: 760px)").matches)
        setSidebarVisible(false);
    },
    [notify],
  );

  const closeTab = (path) => {
    const index = openTabs.indexOf(path);
    const remaining = openTabs.filter((tab) => tab !== path);
    setOpenTabs(remaining);
    if (activePath === path) {
      const next = remaining[Math.min(index, remaining.length - 1)] || null;
      setActivePath(next);
    }
  };

  const closeOthers = (path) => {
    setOpenTabs([path]);
    setActivePath(path);
  };

  const closeAll = () => {
    setOpenTabs([]);
    setActivePath(null);
  };

  const showView = useCallback((view) => {
    setActiveView(view);
    setSidebarVisible(true);
  }, []);

  const selectView = (view) => {
    if (view === activeView && sidebarVisible) {
      setSidebarVisible(false);
      return;
    }
    if (view === "search") setSearchSeed("");
    setActiveView(view);
    setSidebarVisible(true);
  };

  const toggleFolder = (path) => {
    setExpandedFolders((current) => ({ ...current, [path]: !current[path] }));
  };

  const collapseAllFolders = () => {
    setExpandedFolders({ "": true });
    notify("All folders collapsed.");
  };

  const revealPath = useCallback(
    (path) => {
      const parts = path.split("/");
      const next = { "": true };
      let prefix = "";
      parts.slice(0, -1).forEach((segment) => {
        prefix = prefix ? `${prefix}/${segment}` : segment;
        next[prefix] = true;
      });
      setExpandedFolders((current) => ({ ...current, ...next }));
      setActiveView("explorer");
      setSidebarVisible(true);
      notify(`Revealed ${parts[parts.length - 1]} in the explorer.`);
    },
    [notify],
  );

  const openProjectsFolder = useCallback(() => {
    openFile("projects.md");
    setExpandedFolders((current) => ({
      ...current,
      "": true,
      src: true,
      "src/projects": true,
    }));
  }, [openFile]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      notify(
        `${next === "light" ? "Light" : "Dark"} theme on. Your choice is remembered.`,
        "success",
      );
      return next;
    });
  }, [notify]);

  const startDebug = useCallback(() => {
    setDebugging(true);
    setPanelOpen(true);
    setActivePanelTab("debug");
    notify("Debugger attached — portfolio loaded in 312 ms.", "success");
  }, [notify]);

  const stopDebug = useCallback(() => {
    setDebugging(false);
    setPanelOpen(true);
    setActivePanelTab("debug");
    notify("Debug session stopped.");
  }, [notify]);

  const toggleTerminal = () => {
    if (panelOpen) {
      setPanelOpen(false);
    } else {
      setActivePanelTab("terminal");
      setPanelOpen(true);
    }
  };

  const openProblems = () => {
    setPanelOpen(true);
    setActivePanelTab("problems");
  };

  const newTerminal = () => {
    setPanelOpen(true);
    setActivePanelTab("terminal");
    window.setTimeout(() => terminalRef.current?.newTerminal(), 20);
  };

  const clearTerminal = () => {
    setPanelOpen(true);
    setActivePanelTab("terminal");
    window.setTimeout(() => terminalRef.current?.clear(), 20);
  };

  const commitChanges = () => {
    if (changes.length === 0) {
      notify("There are no changes to commit.");
      return;
    }
    if (!gitMessage.trim()) {
      setCommitError("Write a short commit message first.");
      return;
    }
    const count = changes.length;
    setRecentCommits((current) =>
      [
        {
          hash: Math.random().toString(16).slice(2, 9),
          message: gitMessage.trim(),
          time: "just now",
        },
        ...current,
      ].slice(0, 5),
    );
    setChanges([]);
    setGitMessage("");
    setCommitError("");
    notify(
      `Committed ${count} ${count === 1 ? "file" : "files"} to main.`,
      "success",
    );
  };

  const discardChange = (path) => {
    setChanges((current) => current.filter((change) => change.path !== path));
    notify(`Discarded changes in ${path.split("/").pop()}.`);
  };

  const discardAll = () => {
    const count = changes.length;
    setChanges([]);
    setGitMessage("");
    setCommitError("");
    notify(
      `Discarded ${count} ${count === 1 ? "change" : "changes"}. Working tree clean.`,
    );
  };

  const openFileContextMenu = (event, node) => {
    const project = projectForPath(node.path)
      ? projectById(projectForPath(node.path))
      : null;
    const items = [
      {
        label: "Open",
        icon: FolderOpen,
        action: () => openFile(node.path),
      },
      ...(project
        ? [
            {
              label: "Open Live Demo",
              icon: ExternalLink,
              action: () => window.open(project.demo, "_blank", "noopener"),
            },
            {
              label: "Open Source Code",
              icon: Link2,
              action: () => window.open(project.source, "_blank", "noopener"),
            },
          ]
        : []),
      { divider: true },
      {
        label: "Copy Path",
        icon: Copy,
        action: () =>
          copyText(`D:\\souren-roy\\${node.path}`, "Absolute path copied."),
      },
      {
        label: "Copy Relative Path",
        icon: Copy,
        action: () => copyText(node.path, "Relative path copied."),
      },
      {
        label: "Find in Folder",
        icon: Search,
        action: () => {
          setSearchSeed(node.name.replace(/\.[^.]+$/, ""));
          showView("search");
        },
      },
      {
        label: "Reveal in Explorer",
        icon: FileSearch,
        action: () => revealPath(node.path),
      },
      { divider: true },
      { label: "Rename", disabled: true },
      { label: "Delete", disabled: true },
    ];
    setContextMenu({ x: event.clientX, y: event.clientY, items });
  };

  const openTabContextMenu = (event, path) => {
    const items = [
      { label: "Open", icon: FolderOpen, action: () => openFile(path) },
      {
        label: "Close",
        icon: Trash2,
        shortcut: "Ctrl+W",
        action: () => closeTab(path),
      },
      { label: "Close Others", action: () => closeOthers(path) },
      { label: "Close All", action: closeAll },
      { divider: true },
      {
        label: "Copy Path",
        icon: Copy,
        action: () =>
          copyText(`D:\\souren-roy\\${path}`, "Absolute path copied."),
      },
      {
        label: "Copy Relative Path",
        icon: Copy,
        action: () => copyText(path, "Relative path copied."),
      },
      { divider: true },
      {
        label: "Reveal in Explorer",
        icon: FileSearch,
        action: () => revealPath(path),
      },
      { label: "Keep Open", disabled: true },
    ];
    setContextMenu({ x: event.clientX, y: event.clientY, items });
  };

  const handleMenuAction = (action) => {
    switch (action) {
      case "palette":
        openPalette("commands");
        break;
      case "quickopen":
        openPalette("files");
        break;
      case "theme":
        toggleTheme();
        break;
      case "toggleSidebar":
        setSidebarVisible((value) => !value);
        break;
      case "togglePanel":
        toggleTerminal();
        break;
      case "problems":
        openProblems();
        break;
      case "view:explorer":
        showView("explorer");
        break;
      case "view:search":
        setSearchSeed("");
        showView("search");
        break;
      case "view:scm":
        showView("scm");
        break;
      case "view:debug":
        showView("debug");
        break;
      case "view:extensions":
        showView("extensions");
        break;
      case "projects":
        openProjectsFolder();
        break;
      case "closeEditor":
        if (activePath) closeTab(activePath);
        break;
      case "closeAll":
        closeAll();
        break;
      case "debug":
        startDebug();
        break;
      case "stopDebug":
        stopDebug();
        break;
      case "newTerminal":
        newTerminal();
        break;
      case "clearTerminal":
        clearTerminal();
        break;
      case "copyPath":
        if (activePath)
          copyText(`D:\\souren-roy\\${activePath}`, "Path copied.");
        break;
      case "welcome":
        openFile("README.md");
        break;
      case "search":
        setSearchSeed("");
        showView("search");
        break;
      case "shortcuts":
        setDialog("shortcuts");
        break;
      case "about":
        setDialog("about");
        break;
      case "minimize":
        notify(
          "This portfolio is already taking up just the right amount of space.",
        );
        break;
      case "maximize":
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.().catch(() => {
            notify("Fullscreen is blocked in this preview.");
          });
        } else {
          document.exitFullscreen?.().catch(() => {});
        }
        break;
      case "closeWindow":
        notify("Use the browser tab controls to close the portfolio.");
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      const mod = event.ctrlKey || event.metaKey;
      const target = event.target;
      const isTyping =
        target instanceof HTMLElement &&
        Boolean(
          target.closest('input, textarea, select, [contenteditable="true"]'),
        );

      if (event.key === "Escape") {
        setPalette((current) => ({ ...current, open: false }));
        setContextMenu(null);
        setDialog(null);
        return;
      }

      if (event.key === "F5") {
        event.preventDefault();
        startDebug();
        return;
      }

      if (!mod) return;
      const key = event.key.toLowerCase();

      if (event.shiftKey && key === "p") {
        event.preventDefault();
        openPalette("commands");
      } else if (!event.shiftKey && key === "p") {
        event.preventDefault();
        openPalette("files");
      } else if (!event.shiftKey && key === "b" && !isTyping) {
        event.preventDefault();
        setSidebarVisible((value) => !value);
      } else if (!event.shiftKey && key === "j" && !isTyping) {
        event.preventDefault();
        toggleTerminal();
      } else if (event.shiftKey && key === "f") {
        event.preventDefault();
        setSearchSeed("");
        showView("search");
      } else if (event.shiftKey && key === "e") {
        event.preventDefault();
        showView("explorer");
      } else if (event.shiftKey && key === "g") {
        event.preventDefault();
        showView("scm");
      } else if (event.shiftKey && key === "d") {
        event.preventDefault();
        showView("debug");
      } else if (event.shiftKey && key === "x") {
        event.preventDefault();
        showView("extensions");
      } else if (event.shiftKey && key === "m") {
        event.preventDefault();
        openProblems();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [startDebug, openPalette, showView]);

  const commands = useMemo(
    () => [
      {
        id: "file.open",
        label: "Go to File…",
        detail: "Quick open any file in the workspace",
        keys: ["Ctrl", "P"],
        targetMode: "files",
      },
      {
        id: "file.readme",
        label: "Open README",
        detail: "Welcome page and project showcase",
        onSelect: () => openFile("README.md"),
      },
      {
        id: "file.about",
        label: "Open About Me",
        detail: "Bio, experience and education",
        onSelect: () => openFile("about.md"),
      },
      {
        id: "file.skills",
        label: "Open Skills",
        detail: "The skills.json file",
        onSelect: () => openFile("skills.json"),
      },
      {
        id: "file.contact",
        label: "Open Contact",
        detail: "Email, links and the contact form",
        onSelect: () => openFile("contact.md"),
      },
      {
        id: "file.package",
        label: "Open package.json",
        detail: "Scripts and dependencies",
        onSelect: () => openFile("package.json"),
      },
      {
        id: "file.settings",
        label: "Open Settings",
        detail: "Workspace preferences",
        onSelect: () => openFile(".vscode/settings.json"),
      },
      {
        id: "projects.all",
        label: "View All Projects",
        detail: "Open the full project list page",
        onSelect: openProjectsFolder,
      },
      ...projects.map((project) => ({
        id: `project.${project.id}`,
        label: `Open Project: ${project.name}`,
        detail: project.tagline,
        onSelect: () => openFile(`src/projects/${project.id}.js`),
      })),
      {
        id: "search.portfolio",
        label: "Search Portfolio",
        detail: "Find a project, skill or phrase",
        keys: ["Ctrl", "Shift", "F"],
        onSelect: () => {
          setSearchSeed("");
          showView("search");
        },
      },
      {
        id: "theme.toggle",
        label: "Toggle Light / Dark Theme",
        detail: "Switch the whole workspace appearance",
        onSelect: toggleTheme,
      },
      {
        id: "terminal.toggle",
        label: "Toggle Terminal",
        detail: "Open the panel at the bottom",
        keys: ["Ctrl", "J"],
        onSelect: toggleTerminal,
      },
      {
        id: "sidebar.toggle",
        label: "Toggle Side Bar",
        detail: "Show or hide the explorer column",
        keys: ["Ctrl", "B"],
        onSelect: () => setSidebarVisible((value) => !value),
      },
      {
        id: "debug.start",
        label: "Start Debugging",
        detail: "Launch the portfolio debug session",
        keys: ["F5"],
        onSelect: startDebug,
      },
      {
        id: "editors.closeAll",
        label: "Close All Editors",
        detail: "Leave the editor area empty",
        onSelect: closeAll,
      },
      {
        id: "email.copy",
        label: "Copy Email Address",
        detail: profile.email,
        onSelect: () => copyText(profile.email, "Email address copied."),
      },
      {
        id: "help.shortcuts",
        label: "Keyboard Shortcuts",
        detail: "Every shortcut in one place",
        onSelect: () => setDialog("shortcuts"),
      },
      {
        id: "help.about",
        label: "About This Portfolio",
        detail: "What it is and how it is built",
        onSelect: () => setDialog("about"),
      },
      {
        id: "link.github",
        label: "Open GitHub Profile",
        detail: "github.com/sourenroy-in",
        onSelect: () => window.open(profile.github, "_blank", "noopener"),
      },
    ],
    [
      openFile,
      openProjectsFolder,
      openPalette,
      showView,
      startDebug,
      toggleTheme,
      copyText,
    ],
  );

  const paletteFiles = useMemo(
    () =>
      allFiles.map((file) => ({
        path: file.path,
        name: file.name,
        icon: file.icon,
      })),
    [],
  );

  return (
    <div className="workbench-shell">
      <TitleBar
        activeView={activeView}
        debugging={debugging}
        onAction={handleMenuAction}
        onOpenQuickOpen={() => openPalette("files")}
      />

      <div className="workbench">
        <ActivityBar
          activeView={activeView}
          sidebarVisible={sidebarVisible}
          changesCount={changes.length}
          debugging={debugging}
          onSelectView={selectView}
          onOpenSettings={() => openFile(".vscode/settings.json")}
          onOpenAbout={() => setDialog("about")}
        />

        {sidebarVisible && (
          <Sidebar
            view={activeView}
            onCloseOnMobile={() => setSidebarVisible(false)}
            expandedFolders={expandedFolders}
            onToggleFolder={toggleFolder}
            onCollapseAll={collapseAllFolders}
            openTabs={openTabs}
            activePath={activePath}
            onOpenFile={openFile}
            onCloseTab={closeTab}
            changes={changes}
            onFileContextMenu={openFileContextMenu}
            onNotify={notify}
            seedQuery={searchSeed}
            commitMessage={gitMessage}
            onCommitMessage={(value) => {
              setGitMessage(value);
              if (commitError) setCommitError("");
            }}
            onCommit={commitChanges}
            commitError={commitError}
            recentCommits={recentCommits}
            onDiscard={discardChange}
            onDiscardAll={discardAll}
            debugging={debugging}
            onStartDebug={startDebug}
            onStopDebug={stopDebug}
          />
        )}

        <div className="editor-column">
          <Editor
            openTabs={openTabs}
            activePath={activePath}
            changes={changes}
            theme={theme}
            onOpenFile={openFile}
            onCloseTab={closeTab}
            onCloseOthers={() => activePath && closeOthers(activePath)}
            onCloseAll={closeAll}
            onOpenProjectsFolder={openProjectsFolder}
            onNotify={notify}
            onTabContextMenu={openTabContextMenu}
            onAction={handleMenuAction}
          />
          <Panel
            ref={terminalRef}
            open={panelOpen}
            activeTab={activePanelTab}
            onTabChange={setActivePanelTab}
            debugging={debugging}
            onClose={() => setPanelOpen(false)}
            onOpenFile={openFile}
            onStartDebug={startDebug}
            onStopDebug={stopDebug}
            onToggleTheme={toggleTheme}
            onNotify={notify}
          />
        </div>
      </div>

      <StatusBar
        activePath={activePath}
        changesCount={changes.length}
        debugging={debugging}
        theme={theme}
        onToggleTheme={toggleTheme}
        onShowGit={() => showView("scm")}
        onOpenProblems={openProblems}
        onStopDebug={stopDebug}
        onNotify={notify}
      />

      <CommandPalette
        open={palette.open}
        mode={palette.mode}
        onClose={closePalette}
        onModeChange={(mode) => setPalette((current) => ({ ...current, mode }))}
        commands={commands}
        files={paletteFiles}
        onOpenFile={openFile}
      />

      {contextMenu && (
        <ContextMenu menu={contextMenu} onClose={() => setContextMenu(null)} />
      )}

      {dialog === "shortcuts" && (
        <ShortcutsDialog onClose={() => setDialog(null)} />
      )}
      {dialog === "about" && <AboutDialog onClose={() => setDialog(null)} />}

      {toast && <Toast toast={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
