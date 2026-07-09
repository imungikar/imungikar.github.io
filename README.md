# [NAME] — Portfolio

A clean, monospace, single-page engineering portfolio. Built with React + Vite.

## Editing your content

All content lives in `src/data/` — no need to touch component code:

| File | What it holds |
| --- | --- |
| `src/data/profile.js` | Name, tagline, socials, email, hero "at a glance" cards |
| `src/data/experiences.js` | The **six** professional experiences (shown first) |
| `src/data/projects.js` | The **four** projects (2×2 card grid) |

Placeholders are written in `[BRACKETS]` — search the project for `[` to find everything left to fill in. The About paragraph is in `src/App.jsx`.

Images/logos/resume go in `public/` (e.g. `public/logos/`, `public/projects/`, `public/resume.pdf`) and are referenced from the data files as `/logos/...`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview the build
```

## Deploy to GitHub Pages

**Option A — GitHub Actions (recommended).** Push to `master`/`main`; the workflow
in `.github/workflows/deploy.yml` builds and deploys. In the repo:
Settings → Pages → Build and deployment → Source = **GitHub Actions**.

- **Project site** (`https://<user>.github.io/ishan-portfolio/`): set
  `base: '/ishan-portfolio/'` in `vite.config.js`.
- **User site or custom domain** (served at root): keep `base: '/'`.

**Option B — manual:** `npm run deploy` (uses the `gh-pages` package to push `dist/`
to a `gh-pages` branch).

## Custom domain (later)

When you buy a domain, add a `CNAME` file to `public/` containing the domain
(e.g. `ishan.dev`), set `base: '/'` in `vite.config.js`, and point your DNS at
GitHub Pages.

## The scroll climber

The left rail shows a stick-figure climber that ascends a dashed "wall" as you
scroll; when you reach the bottom of the page a flag pops out at the summit. On
mobile it collapses to a slim top progress bar with a little flag. Code:
`src/components/ScrollClimber.jsx` + `.css`.
