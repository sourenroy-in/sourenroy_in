# Deployment — putting the site online

The finished website is a folder of plain files. There is no server to rent and no database to configure.

## 1. Build the finished site

In a terminal opened in the `app` folder:

```bash
npm install    # only needed the first time, or after libraries change
npm run build
```

You should see Vite finish without errors. The result is:

```text
app/dist/
├── index.html
├── icon.png, 123.jpg, profile.jpg, favicon.svg
└── assets/     (compiled CSS, JavaScript and fonts)
```

## 2. Check it locally before uploading

```bash
npm run preview
```

Open the address it prints (usually `http://localhost:4173`). Click through the home page, a project, the menus, the search panel and the terminal. If it works here, it will work online.

Press `Ctrl+C` in the terminal to stop the preview.

## 3. GitHub Pages (recommended)

1. Create a GitHub repository and push the **source project** (the `app` folder contents) to it.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch (usually `main`) and the folder `/root` if you committed the built files there, or `/docs`… — see the two options below.

### Option A — commit the build (simplest, no automation)

Copy the **contents** of `dist/` into a `docs/` folder at the repository root (or keep them at the root) and commit them. Then set GitHub Pages to serve that folder. Every time you change content, rebuild and commit the new `dist/` contents again.

### Option B — GitHub Actions (automatic)

Add a workflow that runs `npm install`, `npm run build` on the `app` folder and publishes `app/dist` with `actions/upload-pages-artifact` and `actions/deploy-pages`. Because `vite.config.js` uses `base: './'` and navigation uses `#/` links, the site works from a repository subpath such as `https://username.github.io/repository-name/`.

## 4. Other static hosts

Upload the contents of `dist/` to any of these (drag-and-drop works on most):

- Netlify
- Vercel
- Cloudflare Pages
- GitHub Pages
- Any ordinary web hosting account (via FTP) — put the files in the public/html folder

If the host asks for a build command, use `npm run build` with the publish directory set to `app/dist` (or `dist` if `app` is the project root).

## 5. Why direct links still work

A project link looks like `https://your-site/#/src/projects/hirefast.js`. Everything after `#` is read by the browser, never sent to the server, so the host never needs special routing rules. Refreshing that link still opens the right project.

## 6. Checks after publishing

- Open the site on a phone as well as a desktop — the sidebar hides and the layout narrows automatically.
- Click every GitHub link and confirm it opens the right repository.
- Open the terminal and type `help`, then `projects`, then `open hirefast`.
- Toggle light/dark mode, refresh, and confirm your choice is remembered.
- Try a deep link by pasting `your-site/#/about.md` into the address bar.

## 7. Troubleshooting

| Symptom | Likely cause and fix |
| --- | --- |
| Blank white page | Assets were uploaded from the wrong folder. Upload the **contents** of `dist/`, with `index.html` at the top level. |
| Styles missing / icons broken | The host is serving from a subpath but `base: './'` was changed. Restore `base: './'` in `vite.config.js` and rebuild. |
| Old content still showing | Browser cache. Refresh with `Ctrl+F5`, or upload a fresh build. |
| Deep link shows the README | The path after `#` must match a file in `src/data/fileTree.js` (for example `src/projects/hirefast.js`). |
| Build fails locally | Read the error text: it names the file and line. Restore the last backup of that file and rebuild. |
| Contact form does nothing | It deliberately opens the visitor's email app. If no mail app is configured, use the direct email link instead. |

## 8. Security and privacy notes

- The site stores only one thing in the visitor's browser: their theme choice (`localStorage` key `portfolio-theme`).
- The contact form sends no data to a server; it opens `mailto:` with a prepared message.
- There are no cookies, trackers or analytics.
- `.env.example` is a template for a possible future backend and contains no secrets. Never commit a real `.env` file with credentials.
