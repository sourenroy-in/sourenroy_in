/*
 * What: Hand-made CSS and SVG illustrations for each project category.
 * Why it exists: Gives each card visual variety without copying logos or photos.
 */

import {
  BarChart3,
  Check,
  Code2,
  FolderGit2,
  ListChecks,
  MessagesSquare,
  NotebookPen,
  ShoppingBag,
  Terminal,
} from "lucide-react";

const ICONS = {
  tasks: ListChecks,
  shop: ShoppingBag,
  chat: MessagesSquare,
  chart: BarChart3,
  notes: NotebookPen,
  terminal: Terminal,
  repo: FolderGit2,
  code: Code2,
};

function TasksArt() {
  const items = [
    { title: "Frontend applicant", tag: "New", done: true },
    { title: "Review job post", tag: "Today", done: false },
    { title: "Download resume", tag: "PDF", done: false },
  ];
  return (
    <div className="mini-tasks">
      {items.map((item) => (
        <div className="mini-task" key={item.title}>
          <span className={`mini-check ${item.done ? "is-done" : ""}`}>
            {item.done ? <Check size={9} /> : null}
          </span>
          <span className="mini-task-title">{item.title}</span>
          <span className="mini-task-tag">{item.tag}</span>
        </div>
      ))}
      <div className="mini-progress">
        <span />
      </div>
    </div>
  );
}

function ShopArt() {
  return (
    <div className="mini-shop">
      {[0, 1, 2, 3].map((item) => (
        <div className="mini-product" key={item}>
          <span className={`mini-product-img tone-${item}`} />
          <span className="mini-line w-80" />
          <span className="mini-line w-40" />
        </div>
      ))}
    </div>
  );
}

function ChatArt() {
  return (
    <div className="mini-chat">
      <div className="mini-chat-row">
        <span className="mini-avatar tone-0" />
        <span className="mini-bubble">Just shipped the new board view 🚀</span>
      </div>
      <div className="mini-chat-row">
        <span className="mini-avatar tone-2" />
        <span className="mini-bubble is-muted">
          The drag ordering feels instant.
        </span>
      </div>
      <div className="mini-chat-row">
        <span className="mini-avatar tone-1" />
        <span className="mini-bubble is-short">
          <i />
          <i />
          <i />
        </span>
      </div>
    </div>
  );
}

function ChartArt() {
  const bars = [38, 62, 48, 78, 58, 92, 70];
  return (
    <div className="mini-chart">
      <div className="mini-chart-head">
        <span className="mini-line w-40" />
        <span className="mini-chart-badge">+24%</span>
      </div>
      <div className="mini-bars">
        {bars.map((height, index) => (
          <span
            key={index}
            style={{ height: `${height}%` }}
            className={index === 5 ? "is-peak" : ""}
          />
        ))}
      </div>
      <div className="mini-chart-labels">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

function NotesArt() {
  return (
    <div className="mini-notes">
      <div className="mini-notes-side">
        <span className="mini-line w-80" />
        <span className="mini-line w-60" />
        <span className="mini-line w-70" />
        <span className="mini-line w-40" />
      </div>
      <div className="mini-note-page">
        <span className="mini-note-title" />
        <span className="mini-line w-90" />
        <span className="mini-line w-70" />
        <span className="mini-line w-80" />
        <span className="mini-line w-50" />
        <span className="mini-note-pill"># ideas</span>
      </div>
    </div>
  );
}

function CodeArt() {
  return (
    <div className="mini-code">
      <span className="mini-code-line">
        <i className="tok-key" />
        <i className="tok-string" />
      </span>
      <span className="mini-code-line ind-1">
        <i className="tok-key" />
        <i className="tok-string short" />
      </span>
      <span className="mini-code-line ind-2">
        <i className="tok-key" />
        <i className="tok-number" />
      </span>
      <span className="mini-code-line ind-2">
        <i className="tok-key" />
        <i className="tok-string" />
      </span>
      <span className="mini-code-line ind-1">
        <i className="tok-key" />
        <i className="tok-boolean" />
      </span>
      <span className="mini-code-line">
        <i className="tok-key" />
        <i className="tok-string short" />
      </span>
    </div>
  );
}

function TerminalArt() {
  return (
    <div className="mini-terminal">
      <p className="mini-term-row">
        <span className="mini-term-prompt">$</span>
        <span className="mini-term-cmd">
          node index.js add &quot;Ship portfolio&quot;
        </span>
      </p>
      <p className="mini-term-row is-muted">
        <span className="mini-term-ok">✓</span>
        <span>Task #3 added</span>
      </p>
      <p className="mini-term-row">
        <span className="mini-term-prompt">$</span>
        <span className="mini-term-cmd">node index.js list</span>
      </p>
      <div className="mini-term-task">
        <span className="mini-check is-done">
          <Check size={8} />
        </span>
        <span>Ship portfolio</span>
        <em>done</em>
      </div>
      <div className="mini-term-task">
        <span className="mini-check" />
        <span>Read Node docs</span>
        <em>todo</em>
      </div>
      <p className="mini-term-row">
        <span className="mini-term-prompt">$</span>
        <span className="mini-term-cursor" />
      </p>
    </div>
  );
}

const REPO_FILES = {
  Java: ["src/Main.java", "src/Loops.java", "README.md"],
  Python: ["main.py", "basics.py", "README.md"],
  C: ["main.c", "arrays.c", "README.md"],
};

function RepoArt({ project }) {
  const language = project?.tech?.[0] || "Code";
  const files = REPO_FILES[language] || ["README.md", "src/index.js"];
  return (
    <div className="mini-repo">
      <div className="mini-repo-head">
        <FolderGit2 size={10} />
        <span>sourenroy-in/{project?.repo || project?.id}</span>
      </div>
      <div className="mini-repo-files">
        {files.map((file) => (
          <div className="mini-repo-file" key={file}>
            <span className={`mini-repo-dot lang-${language.toLowerCase()}`} />
            <span>{file}</span>
          </div>
        ))}
      </div>
      <div className="mini-repo-foot">
        <span className={`mini-repo-dot lang-${language.toLowerCase()}`} />
        <span>{language}</span>
        <span className="mini-repo-badge">Public</span>
      </div>
    </div>
  );
}

const VARIANT = {
  tasks: TasksArt,
  shop: ShopArt,
  chat: ChatArt,
  chart: ChartArt,
  notes: NotesArt,
  terminal: TerminalArt,
  repo: RepoArt,
  code: CodeArt,
};

export default function ProjectArt({ project, size = "card" }) {
  const Icon = ICONS[project.icon] || Code2;
  const Variant = VARIANT[project.icon] || CodeArt;
  const artUrl = project.repo
    ? `${project.repo} · GitHub`
    : `${project.id}.app`;

  return (
    <div
      className={`project-art accent-${project.accent} size-${size}`}
      aria-hidden="true"
    >
      <span className="project-art-glow" />
      <span className="project-art-grid" />
      <span className="project-art-badge">
        <Icon size={size === "large" ? 22 : 16} strokeWidth={1.7} />
      </span>
      <div className="project-art-window">
        <div className="project-art-bar">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
          <span className="project-art-url">{artUrl}</span>
        </div>
        <div className="project-art-screen">
          <Variant project={project} />
        </div>
      </div>
    </div>
  );
}
