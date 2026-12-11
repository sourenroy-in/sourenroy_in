/*
 * What: Temporary notification bubble for actions such as copying a link.
 * Why it exists: Provides feedback for actions with no visible page change; App.jsx dismisses it automatically.
 */

import { Check, Info, X } from "lucide-react";

export default function Toast({ toast, onClose }) {
  return (
    <div
      className={`toast toast-${toast.tone || "info"}`}
      role="status"
      key={toast.id}
    >
      <span className="toast-icon">
        {toast.tone === "success" ? <Check size={14} /> : <Info size={14} />}
      </span>
      <span className="toast-text">{toast.message}</span>
      <button
        type="button"
        className="toast-close"
        onClick={onClose}
        aria-label="Dismiss notification"
      >
        <X size={13} />
      </button>
    </div>
  );
}
