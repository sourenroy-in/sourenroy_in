# Start here — how this website works (no coding needed)

Think of this project as a **digital office** that is arranged to look like VS Code. Nothing here is a real code editor: the "files" are just pages about you, and the "terminal" is a small demonstration. That is what makes the idea memorable to visitors.

## The five parts of the picture

1. **The top bar** — the menu row (`File`, `Edit`, `View`, and so on). Clicking a menu opens a dropdown that does something real: opens a page, toggles the theme, closes tabs, starts the fake debug session.
2. **The left rail** — five icons down the side. They switch the left panel between Explorer, Search, Source Control, Run/Debug and Extensions.
3. **The left panel** — the file tree, a search box, a pretend git commit box, a debug launcher and a list of "installed" tools.
4. **The middle editor** — tabs across the top and one page at a time underneath. The home page, each project page, About, Contact and "code" pages all live here.
5. **The bottom panel and status bar** — a terminal you can type into (`help`, `clear`, `theme`, `ls`, `open`), plus the blue status strip that shows the branch, theme toggle and notifications.

## Where your information lives

Almost everything a visitor reads comes from two files:

- `src/data/content.js` — your name, role, intro, skills, experience, contact links, keyboard shortcuts and terminal welcome text.
- `src/data/projects.js` — your projects: names, descriptions, features, metrics and GitHub URLs.

Everything else in the project is there to **display** that information nicely. If you want to add a project or change your email, you only touch those two data files. The rest can stay untouched.

## A safe way to make a change

1. Make a copy of the file you are about to edit (a backup on your desktop is fine).
2. Open the file in any text editor, such as Notepad or VS Code.
3. Change only the text between the quote marks. Do not delete commas, brackets or curly braces `{ }`.
4. Save the file.
5. Rebuild the site by running `npm run build` in a terminal opened in the `app` folder. If you see no errors, the change is safe.
6. Look at the result with `npm run preview`.

More examples are in [CUSTOMIZATION.md](CUSTOMIZATION.md).

## What you can safely ignore

- `package-lock.json` — an automatic record of exact library versions. Never edit it by hand.
- `dist/` — the generated output. It is recreated every time you build; any manual edit there will be lost.
- `node_modules/` — downloaded libraries. It is created by `npm install` and can be deleted and rebuilt.
- `.env.example` — a template for a database that this static site does not currently use. It does nothing on its own.

## If something looks wrong

- **Changed text does not appear** — make sure you edited `src/data/`, refreshed the browser, and rebuilt with `npm run build`.
- **A link goes nowhere** — the project's `source` field in `src/data/projects.js` must be a full URL starting with `https://`.
- **A picture is missing** — pictures live in `public/` and are referred to by name only (for example `123.jpg`).
- **The build fails** — read the last error line; it usually names the file and line number. Undo your last edit and build again.

## What is not included (yet)

- No real login, database or backend. MERN (MongoDB, Express, React, Node) is the _subject_ of the portfolio and the developer's skill set; the website itself is pure front-end so it can be hosted for free.
- No analytics, cookies or visitor tracking.
- The contact form opens the visitor's email app with a ready-made message; it does not store anything.

If you want any of those added, just ask in the next message — the project is designed so new features can be slotted in without rewriting the whole site.
