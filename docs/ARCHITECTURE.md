# Architecture — how the pieces fit together

This document explains the *method* behind the file layout. Read [FILE-REFERENCE.md](FILE-REFERENCE.md) first if you want to know what an individual file does.

## The one-sentence version

Static **data** files describe you and your projects; React **components** turn that data into a fake VS Code workbench; **CSS** supplies the VS Code dark/light palettes; Vite bundles everything into `dist/` so it can be hosted as plain files.

## Layer diagram

```text
index.html                 loads the empty #root element
    │
    ▼
src/main.jsx               mounts <App/>, imports fonts and styles.css
    │
    ▼
src/App.jsx                ALL shared state + actions + keyboard shortcuts
    │
    ├── TitleBar.jsx       menus ──────────┐
    ├── ActivityBar.jsx    view switcher   │
    ├── Sidebar.jsx ──► five sidebar panels│  all receive props/callbacks
    ├── Editor.jsx ──► seven page views    │  from App.jsx
    ├── Panel.jsx          terminal        │
    ├── StatusBar.jsx      blue bar        │
    └── overlays: CommandPalette, ContextMenu, Dialogs, Toast
                                           │
src/data/*.js ◄────────────────────────────┘  (data flows down, events flow up)
    │
    ▼
src/styles.css + src/styles/*.css           (tokens → chrome → pages)
    │
    ▼
vite build  ──►  dist/  ──►  any static host
```

## Why this shape

### 1. Data is separate from presentation

`content.js`, `projects.js`, `fileTree.js` and `fileContents.js` contain no React code. They export plain objects and arrays. That means:

- A content edit cannot accidentally break the UI.
- The same project object feeds the home card, the list page, the detail page, the search index, the command palette and the generated "source code" text.
- If a real API is added later, it can replace the data files without touching any component.

### 2. `App.jsx` owns state; components report events

`App.jsx` holds the things several parts of the screen need to agree on:

| State | Why it is shared |
| --- | --- |
| `activePath`, `openTabs` | The explorer opens a file, the editor shows it, the status bar names it and the URL hash follows it. |
| `activeView`, `sidebarVisible` | The activity rail, sidebar and several menu items all switch or toggle the same panel. |
| `theme` | The status bar toggle, command palette and `.vscode/settings.json` display must agree. |
| `panelOpen`, `activePanelTab`, `debugging` | Menus, shortcuts, the Run/Debug panel and the bottom panel all control one panel. |
| `changes`, `gitMessage`, `recentCommits` | Source Control, the activity badge and status bar share one pretend git state. |
| `palette`, `dialog`, `contextMenu`, `toast` | Overlays are global; only one of each needs to exist at a time. |

Components receive values as props and call functions such as `onOpenFile` or `onAction` when the visitor interacts. This is React's standard "data down, events up" pattern.

### 3. Navigation uses the URL hash

`App.jsx` writes `#/<file path>` into the address bar whenever the active tab changes (for example `#/src/projects/hirefast.js`). On load and on `hashchange`, it reads that value back and opens the matching file.

Why a hash and not normal paths? GitHub Pages and other static hosts cannot run server-side routing. A hash is handled entirely in the browser, so refreshing a deep link never produces a "404".

### 4. Theming is a set of CSS variables

`src/styles.css` defines all colours twice: once under `:root` (dark) and once under `:root[data-theme="light"]`. `App.jsx` changes `document.documentElement.dataset.theme` and saves the choice in `localStorage`. Components never hard-code main colours; they use variables, so one theme switch repaints the whole workbench.

### 5. Three stylesheets, three concerns

- `styles.css` — tokens and shared atoms (theme, buttons, overlays, syntax colours).
- `styles/workspace.css` — the VS Code frame (chrome, panels, tabs, status bar).
- `styles/content.css` — the pages and the hand-made project artwork.

CSS `@import` at the top of `styles.css` pulls the other two in, and Vite merges them into the final build.

### 6. Icons come from one library

`lucide-react` supplies the interface icons; `FileIcon.jsx` and `ProjectArt.jsx` map semantic names to icons and CSS colours. Nothing is copied from a brand's logo files — the artwork is built from simple shapes and gradients.

## Tracing one click end to end

**Visitor clicks the "Hirefast" card on the home page:**

1. `HomeView.jsx` renders the card from the `projects` array in `data/projects.js`.
2. Its button calls `onOpenFile('src/projects/hirefast.js')` — a callback passed down from `App.jsx` through `Editor.jsx`.
3. `App.jsx` checks the path against `allFiles` from `data/fileTree.js`, adds it to `openTabs`, sets it as `activePath`, and (on mobile) closes the sidebar.
4. An effect writes the new `#/...` hash and page title.
5. `Editor.jsx` sees the new path, finds the project with `projectById()`, renders `ProjectView.jsx` and a breadcrumb.
6. `ProjectView.jsx` uses `projectCode()` to create the pretend source text and `CodeBlock.jsx` to colour it.
7. `StatusBar.jsx` shows the new file name and language. The change is visible everywhere without any component talking directly to another.

## The build pipeline

1. `npm install` reads `package.json`/`package-lock.json` and fills `node_modules/`.
2. `npm run build` runs Vite. React plugin compiles JSX, CSS is imported and minified, fonts and public assets are copied.
3. `base: './'` makes every generated URL relative.
4. Output lands in `dist/`. `emptyOutDir: true` guarantees there are no stale files from an older build.
5. A static host serves `dist/index.html` plus its assets. No Node server is needed at runtime.

## Design rules for future changes

1. **New text or link?** Change `src/data/`, not a component.
2. **New page?** Add a view under `src/components/views/`, register a pretend file in `data/fileTree.js`, add a case in `Editor.jsx`, and supply its text in `data/fileContents.js` if needed.
3. **New menu item?** Add it to `MENUS` in `TitleBar.jsx` and add a matching `case` in `App.jsx`'s `handleMenuAction`.
4. **New colour?** Add or change a token in `styles.css` and use the variable everywhere; avoid literal hex values in components.
5. **New project?** Add one object to `data/projects.js`. The tree, palette, search, cards, list and pager all update automatically.
6. **Never hand-edit `dist/` or `package-lock.json`** — both are generated.
