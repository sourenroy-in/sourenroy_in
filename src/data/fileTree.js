/*
 * What: Builds the fake VS Code folder tree and exports lookup helpers for files and projects.
 * Why it exists: Every panel needs the same list of pretend files; defining it once keeps tabs and icons consistent.
 */

import projects from "./projects.js";

const projectFiles = projects.map((project) => ({
  type: "file",
  name: `${project.id}.js`,
  path: `src/projects/${project.id}.js`,
  icon: "react",
  language: "JavaScript",
  projectId: project.id,
}));

export const fileTree = [
  {
    type: "folder",
    name: "souren-roy",
    path: "",
    root: true,
    children: [
      {
        type: "folder",
        name: ".vscode",
        path: ".vscode",
        children: [
          {
            type: "file",
            name: "settings.json",
            path: ".vscode/settings.json",
            icon: "json",
            language: "JSON",
          },
        ],
      },
      {
        type: "folder",
        name: "src",
        path: "src",
        children: [
          {
            type: "folder",
            name: "data",
            path: "src/data",
            children: [
              {
                type: "file",
                name: "projects.js",
                path: "src/data/projects.js",
                icon: "js",
                language: "JavaScript",
              },
            ],
          },
          {
            type: "folder",
            name: "projects",
            path: "src/projects",
            children: projectFiles,
          },
        ],
      },
      {
        type: "file",
        name: "README.md",
        path: "README.md",
        icon: "md",
        language: "Markdown",
      },
      {
        type: "file",
        name: "projects.md",
        path: "projects.md",
        icon: "md",
        language: "Markdown",
      },
      {
        type: "file",
        name: "about.md",
        path: "about.md",
        icon: "md",
        language: "Markdown",
      },
      {
        type: "file",
        name: "skills.json",
        path: "skills.json",
        icon: "json",
        language: "JSON",
      },
      {
        type: "file",
        name: "contact.md",
        path: "contact.md",
        icon: "md",
        language: "Markdown",
      },
      {
        type: "file",
        name: "package.json",
        path: "package.json",
        icon: "json",
        language: "JSON",
      },
    ],
  },
];

const collectFiles = (nodes, output = []) => {
  nodes.forEach((node) => {
    if (node.type === "file") output.push(node);
    if (node.children) collectFiles(node.children, output);
  });
  return output;
};

export const allFiles = collectFiles(fileTree);

export const getFile = (path) => allFiles.find((file) => file.path === path);

export const fileLabel = (path) => path.split("/").pop();

export const fileMeta = (path) => {
  const file = getFile(path);
  if (file) return { icon: file.icon, language: file.language };
  if (path.endsWith(".md")) return { icon: "md", language: "Markdown" };
  if (path.endsWith(".json")) return { icon: "json", language: "JSON" };
  if (path.endsWith(".js")) return { icon: "js", language: "JavaScript" };
  return { icon: "js", language: "Plain Text" };
};

export const defaultExpanded = [
  "",
  ".vscode",
  "src",
  "src/data",
  "src/projects",
];

export const projectForPath = (path) => {
  const match = path.match(/^src\/projects\/(.+)\.js$/);
  return match ? match[1] : null;
};
