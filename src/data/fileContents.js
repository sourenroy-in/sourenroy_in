/*
 * What: Generates the text displayed when a visitor opens a pretend config or markdown file.
 * Why it exists: Generating from real data avoids maintaining a second, stale copy of the same information.
 */

import projects from "./projects.js";
import { profile } from "./content.js";

export const packageCode = `{
  "name": "souren-roy-portfolio",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "lucide-react": "^0.468.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "vite": "^6.0.7"
  }
}
`;

export const settingsCode = (theme) => `{
  "workbench.colorTheme": "Portfolio ${theme === "light" ? "Light" : "Dark"}",
  "editor.fontFamily": "'Cascadia Code', Consolas, monospace",
  "editor.fontSize": 14,
  "editor.tabSize": 2,
  "editor.wordWrap": "on",
  "files.autoSave": "afterDelay",
  "workbench.startupEditor": "README.md",
  "portfolio.staticSite": true,
  "portfolio.deployTarget": "GitHub Pages"
}
`;

export const projectsDataCode = `// src/data/projects.js
// Static project data used by the portfolio UI.
// These entries come from the public GitHub account sourenroy-in.

const projects = [
${projects
  .map(
    (project) => `  {
    id: "${project.id}",
    name: "${project.name}",
    tagline: "${project.tagline}",
    year: ${project.year},
    status: "${project.status}",
    stack: [${project.tech
      .slice(0, 4)
      .map((tech) => `"${tech}"`)
      .join(", ")}],
    links: {
      source: "${project.source}",
    },
  }`,
  )
  .join(",\n")}
];

export default projects;
`;

export const skillsCode = (groups) => `{
  "name": "${profile.name}",
  "role": "${profile.role}",
  "focus": "MERN stack",
  "location": "${profile.location}",
  "email": "${profile.email}",
  "linkedin": "${profile.linkedin}",
  "github": "sourenroy-in",
  "openToWork": true,
  "skills": {
${groups
  .map(
    (group) => `    "${group.title.toLowerCase()}": [
${group.skills.map((skill) => `      "${skill}"`).join(",\n")}
    ]`,
  )
  .join(",\n")}
  }
}
`;
