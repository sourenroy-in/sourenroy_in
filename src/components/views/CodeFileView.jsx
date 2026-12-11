/*
 * What: Shows plausible text for opened config and markdown files.
 * Why it exists: Keeps the editor illusion believable by turning real data into editor-like code.
 */

import CodeBlock from "../CodeBlock.jsx";
import { getFile } from "../../data/fileTree.js";
import {
  packageCode,
  projectsDataCode,
  settingsCode,
  skillsCode,
} from "../../data/fileContents.js";
import { skillGroups } from "../../data/content.js";

const DESCRIPTIONS = {
  "skills.json": "A quick, structured view of my skills and contact details.",
  "package.json": "Scripts and dependencies for this static portfolio.",
  ".vscode/settings.json": "Editor preferences for this workspace.",
  "src/data/projects.js":
    "The source of truth for every project card and project tab.",
  "README.md": "Project overview and GitHub Pages deployment notes.",
  "about.md": "A short summary about me and how I work.",
  "contact.md": "How to reach me for roles or projects.",
};

export default function CodeFileView({ path, theme }) {
  const file = getFile(path);
  const name = path.split("/").pop();
  const description =
    DESCRIPTIONS[path] || "A file from this portfolio workspace.";

  let code = "";
  let language = "js";
  if (path === "skills.json") {
    code = skillsCode(skillGroups);
    language = "json";
  } else if (path === "package.json") {
    code = packageCode;
    language = "json";
  } else if (path === ".vscode/settings.json") {
    code = settingsCode(theme);
    language = "json";
  } else if (path === "src/data/projects.js") {
    code = projectsDataCode;
  }

  return (
    <article className="md-view code-file-view">
      <header className="code-file-head">
        <div>
          <span className="eyebrow">
            {file?.language || "Plain text"} · portfolio workspace
          </span>
          <h1>{name}</h1>
          <p>{description}</p>
        </div>
        <span className="read-only-badge">Read-only</span>
      </header>
      <CodeBlock code={code} language={language} filename={path} showHeader />
    </article>
  );
}
