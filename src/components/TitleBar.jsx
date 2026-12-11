/*
 * What: Window controls, app logo, the eight menu dropdowns and the quick-open button.
 * Why it exists: Menus are the most recognisable VS Code feature; each item just names an action handled by App.jsx.
 */

import { useEffect, useRef, useState } from "react";
import { Check, Minus, Search, Square, X } from "lucide-react";

const logoSrc = `${import.meta.env.BASE_URL}icon.png`;

const MENUS = [
  {
    label: "File",
    items: [
      { label: "New File…", accel: "Ctrl+N", disabled: true },
      { label: "Open File…", accel: "Ctrl+P", action: "quickopen" },
      { label: "Open Project…", action: "projects" },
      { divider: true },
      { label: "Save", accel: "Ctrl+S", disabled: true },
      { label: "Close Editor", accel: "Ctrl+W", action: "closeEditor" },
      { label: "Close All Editors", action: "closeAll" },
      { divider: true },
      { label: "Exit", disabled: true },
    ],
  },
  {
    label: "Edit",
    items: [
      { label: "Undo", accel: "Ctrl+Z", disabled: true },
      { label: "Redo", accel: "Ctrl+Y", disabled: true },
      { divider: true },
      { label: "Cut", accel: "Ctrl+X", disabled: true },
      { label: "Copy", accel: "Ctrl+C", disabled: true },
      { label: "Paste", accel: "Ctrl+V", disabled: true },
      { divider: true },
      { label: "Find", accel: "Ctrl+F", action: "search" },
      { label: "Replace", accel: "Ctrl+H", disabled: true },
    ],
  },
  {
    label: "Selection",
    items: [
      { label: "Select All", accel: "Ctrl+A", disabled: true },
      { label: "Copy Path", action: "copyPath" },
      { label: "Copy Relative Path", action: "copyPath" },
    ],
  },
  {
    label: "View",
    items: [
      { label: "Command Palette…", accel: "Ctrl+Shift+P", action: "palette" },
      { label: "Open View…", disabled: true },
      { divider: true },
      { label: "Toggle Theme", action: "theme" },
      { divider: true },
      {
        label: "Explorer",
        accel: "Ctrl+Shift+E",
        action: "view:explorer",
        view: "explorer",
      },
      {
        label: "Search",
        accel: "Ctrl+Shift+F",
        action: "view:search",
        view: "search",
      },
      {
        label: "Source Control",
        accel: "Ctrl+Shift+G",
        action: "view:scm",
        view: "scm",
      },
      {
        label: "Run",
        accel: "Ctrl+Shift+D",
        action: "view:debug",
        view: "debug",
      },
      {
        label: "Extensions",
        accel: "Ctrl+Shift+X",
        action: "view:extensions",
        view: "extensions",
      },
      { divider: true },
      { label: "Problems", accel: "Ctrl+Shift+M", action: "problems" },
      { label: "Terminal", accel: "Ctrl+J", action: "togglePanel" },
      { divider: true },
      { label: "Toggle Side Bar", accel: "Ctrl+B", action: "toggleSidebar" },
    ],
  },
  {
    label: "Go",
    items: [
      { label: "Back", accel: "Alt+←", disabled: true },
      { label: "Forward", accel: "Alt+→", disabled: true },
      { divider: true },
      { label: "Go to File…", accel: "Ctrl+P", action: "quickopen" },
      { label: "Go to Project…", action: "projects" },
      { label: "Go to Symbol…", accel: "Ctrl+Shift+O", disabled: true },
    ],
  },
  {
    label: "Run",
    items: [
      { label: "Start Debugging", accel: "F5", action: "debug" },
      { label: "Run Without Debugging", accel: "Ctrl+F5", action: "debug" },
      {
        label: "Stop Debugging",
        accel: "Shift+F5",
        action: "stopDebug",
        requiresDebug: true,
      },
      { divider: true },
      { label: "Toggle Breakpoint", accel: "F9", disabled: true },
    ],
  },
  {
    label: "Terminal",
    items: [
      { label: "New Terminal", accel: "Ctrl+Shift+`", action: "newTerminal" },
      { label: "Toggle Terminal", accel: "Ctrl+J", action: "togglePanel" },
      { label: "Clear Terminal", action: "clearTerminal" },
      { divider: true },
      { label: "Run Build Task…", accel: "Ctrl+Shift+B", disabled: true },
    ],
  },
  {
    label: "Help",
    items: [
      { label: "Welcome", action: "welcome" },
      { label: "Show All Commands", accel: "Ctrl+Shift+P", action: "palette" },
      {
        label: "Keyboard Shortcuts",
        accel: "Ctrl+K Ctrl+S",
        action: "shortcuts",
      },
      { divider: true },
      { label: "About Portfolio", action: "about" },
      { label: "Project Files", action: "projects" },
    ],
  },
];

export default function TitleBar({
  activeView,
  debugging,
  onAction,
  onOpenQuickOpen,
}) {
  const [openMenu, setOpenMenu] = useState(null);
  const barRef = useRef(null);

  useEffect(() => {
    if (!openMenu) return undefined;
    const close = (event) => {
      if (barRef.current && !barRef.current.contains(event.target))
        setOpenMenu(null);
    };
    const escape = (event) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", escape);
    };
  }, [openMenu]);

  const runItem = (item) => {
    if (item.disabled || !item.action) return;
    setOpenMenu(null);
    onAction(item.action);
  };

  return (
    <header className="title-bar" ref={barRef}>
      <div className="title-bar-left">
        <button
          type="button"
          className="app-mark"
          aria-label="Home"
          title="Home"
          onClick={() => onAction("welcome")}
        >
          <img src={logoSrc} alt="" />
        </button>
        <span className="title-app-name">Portfolio</span>

        <nav className="menu-bar" aria-label="Application menu">
          {MENUS.map((menu) => (
            <div className="menu-wrap" key={menu.label}>
              <button
                type="button"
                className={`menu-trigger ${openMenu === menu.label ? "is-open" : ""}`}
                aria-haspopup="true"
                aria-expanded={openMenu === menu.label}
                onClick={() =>
                  setOpenMenu(openMenu === menu.label ? null : menu.label)
                }
                onMouseEnter={() => {
                  if (openMenu) setOpenMenu(menu.label);
                }}
              >
                {menu.label}
              </button>
              {openMenu === menu.label && (
                <div className="menu-dropdown" role="menu">
                  {menu.items.map((item, index) => {
                    if (item.divider)
                      return (
                        <div
                          className="menu-divider"
                          key={`divider-${index}`}
                          role="separator"
                        />
                      );
                    const checked = item.view && item.view === activeView;
                    const disabled =
                      item.disabled || (item.requiresDebug && !debugging);
                    return (
                      <button
                        type="button"
                        role="menuitem"
                        key={item.label}
                        className={`menu-item ${disabled ? "is-disabled" : ""}`}
                        disabled={disabled}
                        onClick={() => runItem(item)}
                      >
                        <span className="menu-item-check">
                          {checked ? <Check size={13} /> : null}
                        </span>
                        <span className="menu-item-label">{item.label}</span>
                        <span className="menu-item-accel">
                          {item.accel || ""}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      <button
        type="button"
        className="command-center"
        onClick={onOpenQuickOpen}
        title="Search files (Ctrl+P)"
      >
        <Search size={12} />
        <span>souren-roy / portfolio</span>
        <span className="command-center-shortcut">Ctrl P</span>
      </button>

      <div className="window-controls">
        <button
          type="button"
          className="window-button"
          aria-label="Minimize"
          onClick={() => onAction("minimize")}
        >
          <Minus size={14} />
        </button>
        <button
          type="button"
          className="window-button"
          aria-label="Maximize"
          onClick={() => onAction("maximize")}
        >
          <Square size={11} />
        </button>
        <button
          type="button"
          className="window-button window-close"
          aria-label="Close"
          onClick={() => onAction("closeWindow")}
        >
          <X size={14} />
        </button>
      </div>
    </header>
  );
}
