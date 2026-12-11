/*
 * What: Bottom panel with terminal, problems, debug console and output tabs, including a small working command set.
 * Why it exists: A believable terminal is isolated here so typing never disturbs the rest of the workbench.
 */

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import {
  Check,
  ChevronDown,
  CircleStop,
  Plus,
  SplitSquareHorizontal,
  Trash2,
  XCircle,
} from "lucide-react";
import { terminalWelcome } from "../data/content.js";
import projects from "../data/projects.js";
import { allFiles } from "../data/fileTree.js";

const PROMPT = "PS D:\\souren-roy>";

const Panel = forwardRef(function Panel(
  {
    open,
    activeTab,
    onTabChange,
    debugging,
    onClose,
    onOpenFile,
    onStartDebug,
    onStopDebug,
    onToggleTheme,
    onNotify,
  },
  ref,
) {
  const [lines, setLines] = useState(terminalWelcome);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [height, setHeight] = useState(230);
  const outputRef = useRef(null);
  const inputRef = useRef(null);
  const dragRef = useRef(null);

  const push = (...entries) => setLines((current) => [...current, ...entries]);

  const clearTerminal = () => {
    setLines([
      { text: 'Terminal cleared. Type "help" for commands.', kind: "dim" },
    ]);
  };

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    clear: clearTerminal,
    newTerminal: () => {
      onTabChange("terminal");
      setLines([
        {
          text: 'New terminal session ready. Type "help" for commands.',
          kind: "dim",
        },
      ]);
      window.setTimeout(() => inputRef.current?.focus(), 30);
    },
  }));

  useEffect(() => {
    if (!open || activeTab !== "terminal" || !outputRef.current) return;
    outputRef.current.scrollTop = outputRef.current.scrollHeight;
  }, [lines, open, activeTab]);

  useEffect(() => {
    if (!open) return undefined;
    const move = (event) => {
      if (!dragRef.current) return;
      const next =
        dragRef.current.startHeight + (dragRef.current.startY - event.clientY);
      setHeight(
        Math.min(Math.max(next, 130), Math.min(window.innerHeight * 0.65, 560)),
      );
    };
    const up = () => {
      dragRef.current = null;
      document.body.classList.remove("is-resizing");
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [open]);

  const startResize = (event) => {
    dragRef.current = { startY: event.clientY, startHeight: height };
    document.body.classList.add("is-resizing");
  };

  const findProject = (value) => {
    const target = value.toLowerCase();
    return projects.find(
      (project) =>
        project.id === target || project.name.toLowerCase() === target,
    );
  };

  const runCommand = (raw) => {
    const command = raw.trim();
    if (!command) return;
    const [name, ...args] = command.split(/\s+/);
    const lower = name.toLowerCase();
    setHistory((current) => [command, ...current].slice(0, 30));
    setHistoryIndex(-1);

    if (lower === "clear") {
      clearTerminal();
      return;
    }

    push({ text: `${PROMPT} ${command}`, kind: "command" });

    if (lower === "help") {
      push(
        { text: "Available commands:", kind: "success" },
        {
          text: "  projects          list every project (click one to open it)",
          kind: "output",
        },
        {
          text: '  open <name>       open a project, e.g. "open hirefast"',
          kind: "output",
        },
        {
          text: "  about / contact   open the about or contact page",
          kind: "output",
        },
        {
          text: "  skills / readme   open skills.json or the README",
          kind: "output",
        },
        { text: "  ls                list workspace files", kind: "output" },
        { text: "  whoami            a one-line introduction", kind: "output" },
        {
          text: "  theme             switch between dark and light",
          kind: "output",
        },
        { text: "  clear             clear this terminal", kind: "output" },
      );
    } else if (lower === "projects") {
      push({
        text: `${projects.length} projects in this portfolio:`,
        kind: "success",
      });
      projects.forEach((project) => {
        push({
          text: `  ${project.name.padEnd(13)} ${project.tagline}`,
          kind: "output",
          action: "open",
          path: `src/projects/${project.id}.js`,
        });
      });
      push({
        text: 'Click a project above, or type "open <name>".',
        kind: "dim",
      });
    } else if (lower === "open") {
      const value = args.join(" ");
      const project = findProject(value);
      if (project) {
        onOpenFile(`src/projects/${project.id}.js`);
        push({
          text: `Opening src/projects/${project.id}.js…`,
          kind: "success",
        });
      } else if (value) {
        push({
          text: `No project called "${value}". Type "projects" to see the list.`,
          kind: "error",
        });
      } else {
        push({ text: "Usage: open <project name>", kind: "dim" });
      }
    } else if (["about", "contact", "skills", "readme"].includes(lower)) {
      const path = {
        about: "about.md",
        contact: "contact.md",
        skills: "skills.json",
        readme: "README.md",
      }[lower];
      onOpenFile(path);
      push({ text: `Opening ${path}…`, kind: "success" });
    } else if (lower === "ls") {
      allFiles.forEach((file) =>
        push({ text: `  ${file.path}`, kind: "output" }),
      );
    } else if (lower === "whoami") {
      push({
        text: "Souren Roy — Software Developer · MERN stack · sourenroy.in@gmail.com",
        kind: "success",
      });
    } else if (lower === "date") {
      push({ text: new Date().toLocaleString(), kind: "output" });
    } else if (lower === "theme") {
      onToggleTheme();
      push({
        text: "Theme switched. Your choice is remembered for next time.",
        kind: "success",
      });
    } else if (lower === "npm" && args[0] === "run" && args[1] === "dev") {
      push(
        { text: "  VITE v6.0.7  ready in 312 ms", kind: "success" },
        { text: "  ➜  Local:   http://localhost:5173/", kind: "accent" },
        { text: '  use "projects" to explore what was built', kind: "dim" },
      );
    } else if (lower === "echo") {
      push({ text: args.join(" "), kind: "output" });
    } else if (lower === "sudo") {
      push({
        text: "Nice try. This portfolio runs on curiosity, not root access.",
        kind: "error",
      });
    } else {
      push(
        { text: `command not found: ${name}`, kind: "error" },
        { text: 'Type "help" to see available commands.', kind: "dim" },
      );
    }
    setInput("");
  };

  const onInputKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      runCommand(input);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const next = Math.min(historyIndex + 1, history.length - 1);
      if (history[next] !== undefined) {
        setHistoryIndex(next);
        setInput(history[next]);
      }
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = historyIndex - 1;
      if (next < 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(next);
        setInput(history[next] || "");
      }
    }
  };

  const problemTabs = [
    { id: "problems", label: "Problems", count: 0 },
    { id: "output", label: "Output", count: null },
    { id: "debug", label: "Debug Console", count: null },
    { id: "terminal", label: "Terminal", count: null },
  ];

  return (
    <section className={`panel ${open ? "" : "is-closed"}`} aria-label="Panel">
      <div
        className="panel-resizer"
        onPointerDown={startResize}
        aria-hidden="true"
      />
      <div className="panel-head">
        <div className="panel-tabs" role="tablist" aria-label="Panel tabs">
          {problemTabs.map((tab) => (
            <button
              type="button"
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`panel-tab ${activeTab === tab.id ? "is-active" : ""}`}
              onClick={() => onTabChange(tab.id)}
            >
              {tab.label}
              {tab.count !== null && (
                <span className="panel-count">{tab.count}</span>
              )}
            </button>
          ))}
        </div>
        <div className="panel-actions">
          <button
            type="button"
            className="icon-button small"
            onClick={() => {
              if (activeTab === "terminal") {
                setLines([
                  {
                    text: 'New terminal session ready. Type "help" for commands.',
                    kind: "dim",
                  },
                ]);
              } else {
                onNotify("A new terminal is available from the Terminal menu.");
              }
            }}
            aria-label="New terminal"
            data-tooltip="New Terminal"
          >
            <Plus size={15} />
          </button>
          <button
            type="button"
            className="icon-button small"
            onClick={() =>
              onNotify("Split terminal is not available in this compact demo.")
            }
            aria-label="Split terminal"
            data-tooltip="Split Terminal"
          >
            <SplitSquareHorizontal size={14} />
          </button>
          <button
            type="button"
            className="icon-button small"
            onClick={() => {
              if (activeTab === "terminal") clearTerminal();
              else onNotify("Nothing to clear in this panel.");
            }}
            aria-label="Clear panel"
            data-tooltip="Clear"
          >
            <Trash2 size={14} />
          </button>
          <button
            type="button"
            className="icon-button small"
            onClick={onClose}
            aria-label="Close panel"
            data-tooltip="Close Panel"
          >
            <ChevronDown size={15} />
          </button>
        </div>
      </div>

      <div className="panel-body" style={{ height }}>
        {activeTab === "problems" && (
          <div className="panel-empty">
            <Check size={18} />
            <div>
              <strong>No problems have been detected in the workspace.</strong>
              <p>TypeScript, lint and link checks are all passing.</p>
            </div>
          </div>
        )}

        {activeTab === "output" && (
          <div className="panel-output">
            <div className="output-toolbar">
              <select defaultValue="Tasks" aria-label="Output channel">
                <option>Tasks</option>
                <option>Vite</option>
              </select>
            </div>
            <pre className="output-log">{`[info] vite v6.0.7 building for production...
[info] transforming modules...
[info] ✓ modules transformed.
[info] dist/index.html                  built
[info] dist/assets/*.css                built
[info] dist/assets/*.js                 built
[info] ✓ static build complete
[info] Ready for GitHub Pages (base: './')`}</pre>
          </div>
        )}

        {activeTab === "debug" && (
          <div className="panel-output">
            {debugging ? (
              <pre className="output-log">{`Launching Portfolio (Chrome)…
Debugger attached to ws://localhost:5173
Resolved 6 project documents
Breakpoint set at src/data/projects.js:12
Portfolio loaded — no exceptions

Waiting for the next breakpoint…`}</pre>
            ) : (
              <div className="panel-empty">
                <CircleStop size={17} />
                <div>
                  <strong>Debug console is empty.</strong>
                  <p>Start a debug session to see runtime output here.</p>
                  <button
                    type="button"
                    className="btn btn-secondary btn-small"
                    onClick={onStartDebug}
                  >
                    Start debugging
                  </button>
                </div>
              </div>
            )}
            {debugging && (
              <div className="debug-console-actions">
                <button
                  type="button"
                  className="btn btn-danger btn-small"
                  onClick={onStopDebug}
                >
                  <XCircle size={13} /> Stop session
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === "terminal" && (
          <div className="terminal" onClick={() => inputRef.current?.focus()}>
            <div className="terminal-output" ref={outputRef}>
              {lines.map((line, index) => (
                <div
                  className={`terminal-line kind-${line.kind}`}
                  key={`${index}-${line.text.slice(0, 12)}`}
                >
                  {line.action === "open" ? (
                    <button
                      type="button"
                      className="terminal-link"
                      onClick={(event) => {
                        event.stopPropagation();
                        onOpenFile(line.path);
                      }}
                    >
                      {line.text}
                      <span aria-hidden="true"> ↗</span>
                    </button>
                  ) : (
                    <span>{line.text || "\u00A0"}</span>
                  )}
                </div>
              ))}
            </div>
            <div className="terminal-input-row">
              <span className="terminal-prompt">{PROMPT}</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={onInputKeyDown}
                aria-label="Terminal command"
                placeholder="Type a command — try help"
                spellCheck={false}
                autoComplete="off"
              />
              <span className="terminal-caret" aria-hidden="true" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
});

export default Panel;
