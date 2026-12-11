# Customization — how to change things safely

Every recipe below follows the same rule: **make a backup, edit, save, rebuild, look**. Nothing goes live until you upload the new `dist/` folder (see [DEPLOYMENT.md](DEPLOYMENT.md)).

## The universal workflow

1. Copy the file you are changing to a safe place (e.g. your Desktop) before editing.
2. Open the original in Notepad, VS Code or any plain-text editor.
3. Change only the words between the quote marks `'…'` or `"…"`.
4. Keep every comma `,`, colon `:`, bracket `[ ]` and brace `{ }` exactly where it is.
5. In a terminal opened in the `app` folder, run:

   ```bash
   npm run build
   ```

6. If it finishes with no error, run `npm run preview` and look at the page. If there is an error, restore your backup and try again.

> A comma at the end of the last item in a list is fine in this project. A **missing** comma between two items is the most common mistake.

---

## 1. Change your name, role, email or social links

Open `src/data/content.js`. The `profile` object at the top contains:

```js
firstName: 'Souren',
name: 'Souren Roy',
role: 'Software Developer',
focus: 'MERN stack',
location: 'India',
email: 'sourenroy.in@gmail.com',
github: 'https://github.com/sourenroy-in',
linkedin: 'https://www.linkedin.com/in/sourenroy-in',
```

Change the text inside the quotes. The home page, about page, contact page, command palette, status bar and page titles all update at once.

Two other files contain human-readable copies that you may want to keep in sync: `README.md` (the "Contact" section at the bottom) and `contact.md`.

**Page title** lives in `index.html` (`<title>…</title>`) and in the description meta tag just above it.

---

## 2. Change your introduction or "About" text

In `src/data/content.js`:

- `profile.tagline` — the one-line line under your name.
- `profile.intro` — the longer first-person introduction on the home page.
- `profile.bio` — two paragraphs shown on the About page; it is an array, so keep the comma between the two quoted lines.
- `profile.funFacts` — the three short lines in the About page.
- `experience`, `education` — the timeline and study summary.

---

## 3. Change or add a project

Open `src/data/projects.js`. Each project is one `{ … }` block. The fields you will most often change:

| Field | Meaning |
| --- | --- |
| `id` | Internal name used in links like `#/src/projects/hirefast.js`. Use lowercase words separated by hyphens and keep it unique. |
| `name`, `repo` | Display name and the GitHub repository name. |
| `tagline`, `blurb`, `description` | Short, medium and long descriptions. |
| `year`, `status`, `role` | Small labels on the detail page. |
| `accent` | Colour theme: `violet`, `emerald`, `sky`, `amber`, `indigo`, `rose`. |
| `icon` | Artwork: `tasks`, `terminal`, `code`, `repo`, `shop`, `chat`, `chart`, `notes`. |
| `tech` | List of technology chips. |
| `features` | Bullet points on the detail page. |
| `metrics` | Three small numbers/labels. |
| `source` | Full GitHub URL — must start with `https://`. |
| `demo` | Full live-demo URL. Leave `''` if there is no demo; the button then disappears. |
| `featured` | `true` shows the project on the home page; `false` keeps it only in the full list. |

**To add a project:** copy one whole block, paste it after the last one, give it a new unique `id`, and change the fields. The explorer tree, command palette, search, home cards, list page and previous/next pager update automatically.

**To remove a project:** delete its whole block including the surrounding `{ … }` and the comma that separates it from the next block.

---

## 4. Change a GitHub or LinkedIn link

Links are full URLs in `src/data/content.js` (`profile.github`, `profile.linkedin`, the `socials` array) and `src/data/projects.js` (`source`, and `demo` when present). Always include `https://` so the browser treats it as a real address.

---

## 5. Change the profile photo or app icon

- Photo: replace the file `public/123.jpg` with your own image, keeping the **exact same file name**. The About page will show the new picture after a rebuild.
- Browser tab icon and workbench logo: replace `public/icon.png`, again keeping the name. A square PNG of at least 64×64 pixels works best.

`public/profile.jpg` and `public/favicon.svg` are older copies and are not currently displayed; you can leave them alone.

---

## 6. Change colours (the theme)

Open `src/styles.css`. The only values you need are in two blocks:

- `:root { … }` — the classic VS Code **dark** theme (the default).
- `:root[data-theme="light"] { … }` — the VS Code **light** theme.

Useful tokens:

| Token | Controls |
| --- | --- |
| `--titlebar-bg` | Top menu bar |
| `--activitybar-bg` | Far-left icon rail |
| `--sidebar-bg` | Left panel |
| `--editor-bg` | Main page background |
| `--status-bg` | Blue bottom bar |
| `--accent` / `--accent-bright` / `--link` | Buttons and links |
| `--text`, `--text-soft`, `--text-dim` | Text colours |
| `--card`, `--card-hover`, `--card-border` | Project cards |
| `--tok-keyword`, `--tok-string`, `--tok-comment` | Code highlighting |

Change the same token in **both** blocks if you want both themes to match. Do not add or remove lines — only change the hex value after the colon.

For deeper layout changes (spacing, font sizes, responsive rules), work in `src/styles/workspace.css` (the editor frame) or `src/styles/content.css` (the pages). That is structural work; make backups first.

---

## 7. Change the keyboard shortcut list or menu items

- The **list shown to visitors** comes from `shortcuts` in `src/data/content.js` (used by the Shortcuts dialog and the empty editor page).
- The **actual key handling** lives in `App.jsx` in the `onKeyDown` effect. If you change a real shortcut, change this handler too.
- Menu labels and structure live in `MENUS` in `src/components/TitleBar.jsx`. Each item's `action` string must match a `case` in `App.jsx`'s `handleMenuAction` function.

---

## 8. Change the welcome text in the terminal

`terminalWelcome` in `src/data/content.js` holds the lines shown when the terminal first opens. Each line is `{ text: '…', kind: 'dim' }`; available kinds include `dim`, `command`, `success`, `accent` and `error`.

The commands the terminal understands (`help`, `projects`, `open <name>`, `about`, `contact`, `skills`, `readme`, `ls`, `whoami`, `date`, `theme`, `echo`, `npm run dev`, `clear`, plus a joke response to `sudo`) are implemented in `src/components/Panel.jsx`.

---

## 9. Change the text on a page heading

Headings such as "Every project, one click away" are written directly inside the view components in `src/components/views/`. These are structural files: you can safely change the words inside an `<h1>` or `<p>`, but do not remove any `<` or `>` symbols. See [FILE-REFERENCE.md](FILE-REFERENCE.md) for which view owns which page.

---

## Things not to change

- `package-lock.json`, `dist/`, `node_modules/` — generated.
- `vite.config.js` — the `base: './'` setting is what makes the site work on GitHub Pages.
- `src/data/fileTree.js` — unless you are adding a brand-new pretend file; the project tree is generated from `projects.js` already.
- Anything you do not understand: back it up first, then ask in the next message.
