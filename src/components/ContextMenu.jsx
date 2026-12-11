/*
 * What: Generic right-click menu with positioning, dividers, disabled items and outside-click closing.
 * Why it exists: Shared by the explorer and tabs so right-click behaves the same everywhere.
 */

import { useEffect, useMemo, useState } from "react";

export default function ContextMenu({ menu, onClose }) {
  const [position, setPosition] = useState({ left: menu.x, top: menu.y });
  const items = useMemo(() => menu.items || [], [menu.items]);

  useEffect(() => {
    const estimatedHeight = items.reduce(
      (height, item) => height + (item.divider ? 9 : 26),
      12,
    );
    const estimatedWidth = 236;
    setPosition({
      left: Math.max(
        8,
        Math.min(menu.x, window.innerWidth - estimatedWidth - 8),
      ),
      top: Math.max(
        8,
        Math.min(menu.y, window.innerHeight - estimatedHeight - 8),
      ),
    });
  }, [menu.x, menu.y, items]);

  useEffect(() => {
    const close = () => onClose();
    const escape = (event) => {
      if (event.key === "Escape") onClose();
    };
    const timer = window.setTimeout(() => {
      document.addEventListener("mousedown", close);
      document.addEventListener("scroll", close, true);
    }, 0);
    document.addEventListener("keydown", escape);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("mousedown", close);
      document.removeEventListener("scroll", close, true);
      document.removeEventListener("keydown", escape);
    };
  }, [onClose]);

  return (
    <div
      className="context-menu"
      style={{ left: position.left, top: position.top }}
      role="menu"
      onMouseDown={(event) => event.stopPropagation()}
    >
      {items.map((item, index) => {
        if (item.divider)
          return (
            <div
              className="menu-divider"
              key={`divider-${index}`}
              role="separator"
            />
          );
        const Icon = item.icon;
        return (
          <button
            type="button"
            role="menuitem"
            key={`${item.label}-${index}`}
            className={`context-item ${item.disabled ? "is-disabled" : ""}`}
            disabled={item.disabled}
            onClick={() => {
              onClose();
              item.action?.();
            }}
          >
            <span className="context-icon">
              {Icon ? <Icon size={13} /> : null}
            </span>
            <span>{item.label}</span>
            {item.shortcut && (
              <span className="context-shortcut">{item.shortcut}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
