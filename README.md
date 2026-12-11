# Souren Roy — VS Code Portfolio

A personal portfolio website that looks and behaves like Visual Studio Code. It is a **static website**: there is no database, no login and no server to run. Everything you see is built from the files in this folder and can be hosted for free on GitHub Pages.

This document is the front door to the project. If you are not a programmer, start with [START-HERE.md](docs/START-HERE.md).

---

## What the website does

- Opens on a **README page** (the home page) with an introduction, featured projects, skills and contact details.
- Shows a **VS Code workbench**: top menu bar, left activity rail, explorer/file tree, editor tabs, bottom terminal panel and blue status bar.
- Lists **six real GitHub projects** with a detail page for each one and a working "source code" link.
- Lets visitors use familiar VS Code actions: menus, command palette (`Ctrl+Shift+P`), quick open (`Ctrl+P`), keyboard shortcuts, right-click menus, a searchable sidebar, fake source-control and extensions panels, and a working terminal demo.
- Remembers the chosen **light or dark theme** in the browser and works on phones and desktops.
- Uses **hash links** such as `#/src/projects/hirefast.js`, so a direct link to a project works even on GitHub Pages.

## Quick start

You need [Node.js](https://nodejs.org/) (version 18 or newer). Then, in this folder:

```bash
npm install      # download the libraries the site needs (once)
npm run dev      # preview the site locally
npm run build    # create the finished site in dist/
npm run preview  # preview the finished build
```

> Tip for a non-coder: `npm run dev` keeps running until you stop it. That is normal. When you are done, press `Ctrl+C` in the terminal.

## The most important idea

There is one place for **words and links**, one place for **projects**, and one place for **looks**:

| I want to change…                                        | Open this file                                                         |
| -------------------------------------------------------- | ---------------------------------------------------------------------- |
| My name, bio, skills, email, social links, keyboard list | `src/data/content.js`                                                  |
| A project's name, description, features or GitHub link   | `src/data/projects.js`                                                 |
| Colours, spacing and fonts                               | `src/styles.css`, `src/styles/workspace.css`, `src/styles/content.css` |
| What appears in the explorer file tree                   | `src/data/fileTree.js`                                                 |
| The text shown when an editor tab is opened              | `src/data/fileContents.js`                                             |

You do **not** need to change the React components to update content. See [CUSTOMIZATION.md](docs/CUSTOMIZATION.md) for step-by-step examples.

## Folder map (short version)

```text
app/
├── index.html              Browser entry point (empty page + title + icon)
├── package.json            Project name, scripts and dependencies
├── vite.config.js          Build settings (relative paths for GitHub Pages)
├── .env.example            Template only — not used by the static website
├── contact.md              Plain-text contact card, kept as a reference
├── public/                 Images copied as-is into the finished site
├── src/
│   ├── main.jsx            Starts React and loads fonts + CSS
│   ├── App.jsx             The brain: state, menus, shortcuts, routing
│   ├── data/               All words, projects and pretend file contents
│   ├── components/         The visible workbench parts (title bar, editor…)
│   │   ├── sidebar/        The five left-hand panels
│   │   └── views/          The pages shown inside the editor
│   └── styles.css          Design tokens + shared rules
│       └── styles/         Workbench and page-specific styling
└── docs/                   The full documentation you are reading
```

A complete explanation of **every single file** — what it does, why it is here and what purpose it serves — lives in [FILE-REFERENCE.md](docs/FILE-REFERENCE.md).

## Documentation index

| Document                                        | Read this when…                                                                              |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------- |
| [START-HERE.md](docs/START-HERE.md)             | You want the site explained in plain English, with no jargon.                                |
| [FOLDER-STRUCTURE.md](docs/FOLDER-STRUCTURE.md) | You want the folder map, which files exist today, and where the future MERN backend will go. |
| [FILE-REFERENCE.md](docs/FILE-REFERENCE.md)     | You want to know what any file does and why it exists.                                       |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md)         | You want to understand how the pieces fit together.                                          |
| [CUSTOMIZATION.md](docs/CUSTOMIZATION.md)       | You want to change text, projects, colours or links safely.                                  |
| [DEPLOYMENT.md](docs/DEPLOYMENT.md)             | You want to put the site online.                                                             |
| [GLOSSARY.md](docs/GLOSSARY.md)                 | A word like "hash routing" or "component" is unfamiliar.                                     |

## Build output

`npm run build` writes the finished, ready-to-upload website into `dist/`. Upload the **contents of `dist/`**, not the whole `app/` folder. The build uses relative paths (`base: './'`), so it works from any folder or repository name.

## Contact

- Email: sourenroy.in@gmail.com
- LinkedIn: https://www.linkedin.com/in/sourenroy-in
- GitHub: https://github.com/sourenroy-in
- Deploy: https://sourenroy-in.github.io/sourenroy_in/#/README.md