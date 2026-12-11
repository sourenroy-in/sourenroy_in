/*
 * What: Start and stop debug buttons plus launch configuration details.
 * Why it exists: Connects the Run and Debug icon to the same debug state used by the panel and status bar.
 */

import {
  CircleStop,
  FileJson2,
  MoreHorizontal,
  Play,
  Plus,
} from "lucide-react";

export default function RunDebugPanel({
  debugging,
  onStartDebug,
  onStopDebug,
  onOpenFile,
  onNotify,
}) {
  return (
    <section className="sidebar-panel" aria-label="Run and Debug">
      <div className="sidebar-head">
        <span className="sidebar-title">Run and Debug</span>
        <div className="sidebar-actions">
          <button
            type="button"
            className="icon-button small"
            onClick={() =>
              onNotify(
                "Run and Debug is ready — press F5 to launch the portfolio.",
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
        {debugging ? (
          <div className="debug-active">
            <div className="debug-active-head">
              <span className="debug-pulse" />
              <strong>Debug session active</strong>
            </div>
            <p>Portfolio (Chrome) is attached on port 5173.</p>
            <button
              type="button"
              className="btn btn-danger btn-full"
              onClick={onStopDebug}
            >
              <CircleStop size={15} />
              Stop debugging
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="debug-run-button"
            onClick={onStartDebug}
          >
            <Play size={16} fill="currentColor" />
            Run and Debug
          </button>
        )}

        <label className="debug-config">
          <span>Configuration</span>
          <select
            defaultValue="Portfolio (Chrome)"
            onChange={(event) =>
              onNotify(`Selected launch configuration: ${event.target.value}.`)
            }
          >
            <option>Portfolio (Chrome)</option>
            <option>API server</option>
          </select>
        </label>

        <p className="debug-help">
          To customize Run and Debug,{" "}
          <button
            type="button"
            className="inline-link"
            onClick={() => onOpenFile(".vscode/launch.json")}
          >
            create a launch.json file
          </button>
          .
        </p>

        <div className="scm-section-head">
          <span>
            Breakpoints <span className="section-count">0</span>
          </span>
          <button
            type="button"
            className="icon-button small"
            onClick={() =>
              onNotify(
                "No breakpoints are set. Add one in a source file to pause here.",
              )
            }
            aria-label="Add breakpoint"
            data-tooltip="Add Breakpoint"
          >
            <Plus size={13} />
          </button>
        </div>
        <p className="debug-empty">
          Breakpoints will appear here when you add them.
        </p>

        {debugging && (
          <>
            <div className="scm-section-head">
              <span>Call Stack</span>
            </div>
            <div className="debug-stack">
              <button
                type="button"
                onClick={() => onOpenFile("src/data/projects.js")}
              >
                <span className="debug-frame">projects.js:12</span>
                <small>module evaluation</small>
              </button>
              <button type="button" onClick={() => onOpenFile("README.md")}>
                <span className="debug-frame">README.md</span>
                <small>welcome screen</small>
              </button>
            </div>
            <div className="scm-section-head">
              <span>Variables</span>
            </div>
            <div className="debug-variables">
              <span>
                <i>▸</i> Local
              </span>
              <span>
                <i>▸</i> Global
              </span>
              <span>
                <i>▸</i> Closure
              </span>
            </div>
          </>
        )}

        <div className="debug-tip">
          <FileJson2 size={14} />
          <span>
            Tip: the launch.json file opens if you want to see how the debugger
            is configured.
          </span>
        </div>
      </div>
    </section>
  );
}
