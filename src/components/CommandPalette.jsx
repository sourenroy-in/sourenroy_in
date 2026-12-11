/*
 * What: Searchable overlay for commands and files with keyboard navigation.
 * Why it exists: Gives visitors a fast, iconic way to reach every feature without hunting through menus.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { Command, CornerDownLeft, FileSearch, Search } from "lucide-react";
import FileIcon from "./FileIcon.jsx";

export default function CommandPalette({
  open,
  mode,
  onClose,
  onModeChange,
  commands,
  files,
  onOpenFile,
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [open]);

  const items = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (mode === "files") {
      return files
        .filter(
          (file) =>
            !needle ||
            file.path.toLowerCase().includes(needle) ||
            file.name.toLowerCase().includes(needle),
        )
        .map((file) => ({
          key: file.path,
          type: "file",
          label: file.name,
          detail: file.path,
          icon: file.icon,
          filePath: file.path,
        }));
    }
    return commands
      .filter(
        (command) =>
          !needle ||
          `${command.label} ${command.detail || ""}`
            .toLowerCase()
            .includes(needle),
      )
      .map((command) => ({ key: command.id, type: "command", ...command }));
  }, [mode, query, commands, files]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const container = listRef.current;
    const active = container?.querySelector(`[data-index="${activeIndex}"]`);
    active?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  useEffect(() => {
    if (!open) return undefined;
    const handler = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((index) =>
          items.length ? (index + 1) % items.length : 0,
        );
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((index) =>
          items.length ? (index - 1 + items.length) % items.length : 0,
        );
      } else if (event.key === "Enter") {
        event.preventDefault();
        const item = items[activeIndex];
        if (!item) return;
        if (item.type === "file") {
          onClose();
          onOpenFile(item.filePath);
        } else if (item.targetMode) {
          onModeChange(item.targetMode);
          setQuery("");
        } else {
          onClose();
          item.onSelect?.();
        }
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, items, activeIndex, onClose, onOpenFile, onModeChange]);

  if (!open) return null;

  const handleChange = (value) => {
    if (mode === "files" && value.startsWith(">")) {
      onModeChange("commands");
      setQuery(value.slice(1));
      return;
    }
    setQuery(value);
  };

  return (
    <div
      className="overlay palette-overlay"
      onMouseDown={onClose}
      role="presentation"
    >
      <div
        className="command-palette"
        role="dialog"
        aria-modal="true"
        aria-label={mode === "commands" ? "Command palette" : "Quick open"}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="palette-input-row">
          {mode === "commands" ? (
            <span className="palette-prefix" aria-hidden="true">
              &gt;
            </span>
          ) : (
            <Search size={15} className="palette-search-icon" />
          )}
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => handleChange(event.target.value)}
            placeholder={
              mode === "commands"
                ? "Type a command or search"
                : "Search files in the portfolio"
            }
            aria-label={mode === "commands" ? "Command search" : "File search"}
            spellCheck={false}
            autoComplete="off"
          />
          <span className="palette-mode-hint">
            {mode === "commands" ? "Ctrl+Shift+P" : "Ctrl+P"}
          </span>
        </div>

        <div className="palette-list" ref={listRef} role="listbox">
          {items.length === 0 && (
            <div className="palette-empty">
              <FileSearch size={18} />
              <span>
                No matching {mode === "commands" ? "commands" : "files"}
              </span>
            </div>
          )}
          {items.map((item, index) => (
            <button
              type="button"
              key={item.key}
              data-index={index}
              role="option"
              aria-selected={index === activeIndex}
              className={`palette-item ${index === activeIndex ? "is-active" : ""}`}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => {
                if (item.type === "file") {
                  onClose();
                  onOpenFile(item.filePath);
                } else if (item.targetMode) {
                  onModeChange(item.targetMode);
                  setQuery("");
                } else {
                  onClose();
                  item.onSelect?.();
                }
              }}
            >
              <span className="palette-item-icon">
                {item.type === "file" ? (
                  <FileIcon icon={item.icon} size={14} />
                ) : (
                  <Command size={14} />
                )}
              </span>
              <span className="palette-item-body">
                <span className="palette-item-label">{item.label}</span>
                {item.detail && (
                  <span className="palette-item-detail">{item.detail}</span>
                )}
              </span>
              {item.keys && (
                <span className="key-combo palette-keys">
                  {item.keys.map((key) => (
                    <kbd key={key}>{key}</kbd>
                  ))}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="palette-foot">
          <span>
            <CornerDownLeft size={12} /> {mode === "commands" ? "Run" : "Open"}
          </span>
          <span>Esc to close</span>
          <span className="palette-count">
            {items.length} {mode === "commands" ? "commands" : "files"}
          </span>
        </div>
      </div>
    </div>
  );
}
