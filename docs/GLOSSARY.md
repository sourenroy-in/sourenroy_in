# Glossary — plain-English meanings

Words used in this project, explained without jargon.

| Term                     | Meaning here                                                                                                                                                              |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **App / application**    | The whole website as a program, centred on `src/App.jsx`.                                                                                                                 |
| **Backend**              | Code that runs on a server (database, API). This portfolio has none: it is entirely front-end.                                                                            |
| **Build**                | The process of turning the source files into the final `dist/` folder that can be uploaded. Run with `npm run build`.                                                     |
| **Bundle**               | A single compiled file (or a few) produced by the build, containing the React code and libraries.                                                                         |
| **Component**            | A reusable piece of the interface written in React, e.g. a title bar or a project card. Files ending in `.jsx` export one component.                                      |
| **CSS**                  | The styling language that controls colours, spacing and fonts.                                                                                                            |
| **CSS variable / token** | A named colour like `--editor-bg`. Changing it in one place updates everything that uses it.                                                                              |
| **Data file**            | A file that only holds information (objects/arrays), not interface code. `content.js` and `projects.js` are data files.                                                   |
| **Design tokens**        | The set of named colours and fonts that define the theme.                                                                                                                 |
| **Dev server**           | A temporary local server used only while developing (`npm run dev`). It is not part of the published site.                                                                |
| **Front-end**            | Everything the visitor sees and interacts with in the browser.                                                                                                            |
| **Hash / hash routing**  | The `#/...` part of the address. The browser reads it to decide which page to show without asking a server.                                                               |
| **JSX**                  | JavaScript with HTML-like tags inside; React's file format (`.jsx`).                                                                                                      |
| **LocalStorage**         | A tiny browser storage area. Used here to remember light or dark mode.                                                                                                    |
| **MERN**                 | MongoDB, Express, React, Node.js — the stack the developer works with. It describes the developer's skills and the example projects, not this website's own architecture. |
| **Meta tag**             | Hidden information in `index.html` for browsers and search engines (page description, icon, theme colour).                                                                |
| **Node.js**              | The runtime you install on your computer so `npm` commands work.                                                                                                          |
| **npm**                  | Node's package manager. `npm install` downloads libraries; `npm run build` runs a script from `package.json`.                                                             |
| **Overlay**              | Something drawn on top of the page: the command palette, right-click menu, dialog or toast.                                                                               |
| **Prop**                 | A value passed from a parent component to a child component (e.g. the current theme).                                                                                     |
| **Public folder**        | `public/` — files copied into the build exactly as they are, such as photos and the icon.                                                                                 |
| **React**                | The library used to build the interface from components.                                                                                                                  |
| **Responsive**           | The layout adapts to narrow screens: the sidebar hides and columns stack.                                                                                                 |
| **Source of truth**      | The one file that is considered correct; all other displays are generated from it. `projects.js` is the source of truth for projects.                                     |
| **State**                | A value the app remembers while it is open, e.g. which tab is active. Stored centrally in `App.jsx`.                                                                      |
| **Static site**          | A website made of files only, with no server-side programming. Cheap or free to host.                                                                                     |
| **Syntax highlighting**  | Colouring code by meaning (keywords blue, strings orange, comments green), as VS Code does.                                                                               |
| **Terminal panel**       | The fake command line at the bottom of the workbench. It accepts a few real demo commands.                                                                                |
| **Theme**                | A complete colour scheme: classic VS Code Dark by default, VS Code Light as an option.                                                                                    |
| **Vite**                 | The build tool that compiles the project quickly and produces `dist/`.                                                                                                    |
| **Viewport**             | The visible area of the browser window. The right-click menu is kept inside it.                                                                                           |
