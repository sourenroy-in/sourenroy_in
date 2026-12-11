/*
 * What: About and keyboard-shortcut modal dialogs with a shared shell.
 * Why it exists: Explanatory overlays can appear over any open page without changing that page.
 */

import { Keyboard, X } from "lucide-react";
import { shortcuts } from "../data/content.js";

function DialogShell({
  title,
  eyebrow,
  onClose,
  children,
  icon: Icon = Keyboard,
  wide = false,
}) {
  return (
    <div
      className="overlay dialog-overlay"
      role="presentation"
      onMouseDown={onClose}
    >
      <div
        className={`dialog ${wide ? "dialog-wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="dialog-head">
          <span className="dialog-icon">
            <Icon size={17} />
          </span>
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2>{title}</h2>
          </div>
          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={16} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function ShortcutsDialog({ onClose }) {
  return (
    <DialogShell
      title="Keyboard shortcuts"
      eyebrow="Help"
      onClose={onClose}
      icon={Keyboard}
    >
      <p className="dialog-lead">
        The workspace works like an editor. These shortcuts move around without
        touching the mouse.
      </p>
      <div className="shortcut-list">
        {shortcuts.map((shortcut) => (
          <div className="shortcut-row" key={shortcut.label}>
            <span>{shortcut.label}</span>
            <span className="key-combo">
              {shortcut.keys.map((key) => (
                <kbd key={key}>{key}</kbd>
              ))}
            </span>
          </div>
        ))}
      </div>
      <p className="dialog-footnote">On a Mac, use Cmd instead of Ctrl.</p>
    </DialogShell>
  );
}

export function AboutDialog({ onClose }) {
  return (
    <DialogShell
      title="About this portfolio"
      eyebrow="Portfolio"
      onClose={onClose}
      icon={Keyboard}
    >
      <p className="dialog-lead">
        A hand-built portfolio that borrows the shape of a code editor: file
        explorer, tabs, command palette, terminal and status bar. It’s a static
        React site, easy to host on GitHub Pages.
      </p>
      <div className="about-dialog-chips">
        {["React", "Vite", "JavaScript", "CSS", "GitHub Pages ready"].map(
          (item) => (
            <span className="chip" key={item}>
              {item}
            </span>
          ),
        )}
      </div>
      <div className="dialog-credit">
        <span className="dialog-credit-mark">SR</span>
        <p>
          Designed and developed by Souren Roy.
          <span>
            Projects link to public repositories on github.com/sourenroy-in.
          </span>
        </p>
      </div>
    </DialogShell>
  );
}
