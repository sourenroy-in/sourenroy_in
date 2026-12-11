/*
 * What: Switches between the five sidebar panels and provides the mobile close button.
 * Why it exists: A small router keeps the panel shell identical while only the inner content changes.
 */

import { X } from "lucide-react";
import ExplorerPanel from "./sidebar/ExplorerPanel.jsx";
import SearchPanel from "./sidebar/SearchPanel.jsx";
import SourceControlPanel from "./sidebar/SourceControlPanel.jsx";
import RunDebugPanel from "./sidebar/RunDebugPanel.jsx";
import ExtensionsPanel from "./sidebar/ExtensionsPanel.jsx";

export default function Sidebar(props) {
  const { view, onCloseOnMobile } = props;

  return (
    <aside className={`sidebar view-${view}`} aria-label="Side bar">
      <button
        type="button"
        className="sidebar-mobile-close"
        onClick={onCloseOnMobile}
        aria-label="Close side bar"
      >
        <X size={16} />
      </button>

      {view === "explorer" && <ExplorerPanel {...props} />}
      {view === "search" && <SearchPanel {...props} />}
      {view === "scm" && <SourceControlPanel {...props} />}
      {view === "debug" && <RunDebugPanel {...props} />}
      {view === "extensions" && <ExtensionsPanel {...props} />}
    </aside>
  );
}
