# SUMMIT Academy website
React + TypeScript + Vite, plain CSS, EN/AR (RTL). Forms run in **demo mode** until a backend is connected.

## Quick preview (no setup)
Double-click `SUMMIT-open-me.html` (needs internet for React and fonts). Rebuild it after edits: `node tools/make-standalone.cjs` (needs `typescript`).

## Run locally
1. Install Node.js 20 from https://nodejs.org
2. In this folder: `npm install`
3. `npm run dev` → open the printed address (http://localhost:5173)
4. Build: `npm run build` (output in `dist/`)

## Put it on GitHub
1. Create a free account at github.com, click **New repository**, name it (any name, e.g. `summit-academy`), keep it **Public**, create it.
2. Upload: on the new repo page click **uploading an existing file**, drag ALL project files and folders (including the hidden `.github` folder), then **Commit changes**. (Or with git: `git init`, `git add .`, `git commit -m "first"`, `git branch -M main`, `git remote add origin <repo-url>`, `git push -u origin main`.)
3. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab; wait for "Deploy to GitHub Pages" to turn green (1–2 min).
5. Your site: `https://<your-username>.github.io/<repo-name>/`

The repo name needs no configuration: the site uses relative paths (`base: './'`) and hash routes (`/#/about`), so it works under any name.

## Connect forms later
`src/lib.tsx → submitForm()` is the single integration point. Set `VITE_FORM_ENDPOINT` (e.g. a Google Apps Script web app that appends to Google Sheets and emails you). CV/certificate uploads are UI-only until Google Drive is connected; they are never claimed as stored.

## Structure
`src/data.ts` all EN/AR text · `src/lib.tsx` language, form, submit · `src/App.tsx` pages · `src/styles.css` design system.

## Future
Add routes/folders for accounts, dashboards, payments, etc. Keep content in `data.ts`, API calls in `lib`.

## If the site does not open
- Do NOT double-click `index.html`: it only works through `npm run dev` or after deploying (Vite builds it first).
- On GitHub the files must be at the repo ROOT (`package.json` visible on the repo's first page), not inside a subfolder.
- The hidden `.github` folder often gets skipped by drag-and-drop: check the repo has `.github/workflows/deploy.yml`; if not, use Add file → Create new file and type that path.
- Settings → Pages → Source must be **GitHub Actions**, then check the Actions tab for a red/green status.
