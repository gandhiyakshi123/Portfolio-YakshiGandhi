# Yakshi Gandhi — Portfolio

Personal portfolio for **Yakshi Gandhi**, Multi Media Programmer with the Ontario
Provincial Police. Content mirrors her
[LinkedIn profile](https://www.linkedin.com/in/yakshi-gandhi-64712a200):
experience, skills, projects, education, certifications, and awards.

**Live site (once GitHub Pages is enabled):**
https://gandhiyakshi123.github.io/Portfolio-YakshiGandhi/

## Tech stack

- [Astro](https://astro.build) 7 — static site generation
- [TypeScript](https://www.typescriptlang.org) 6 — typed content data
- [Tailwind CSS](https://tailwindcss.com) 4 — utility-first styling, dark mode
- GitHub Actions + GitHub Pages — automatic deployment on push to `main`

## Local development

Requires Node.js 22.23.4 or newer.

```bash
npm install
npm run dev      # start the dev server
npm run check    # type-check with astro check
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

## Editing content

All text on the page lives in one typed data file:

```
src/data/profile.ts
```

Edit the headline, about paragraphs, experience entries, skill groups,
projects, education, certifications, or volunteering there and the page
updates automatically. Layout and styling live in `src/layouts/Layout.astro`
and `src/pages/index.astro`; global styles are in `src/styles/global.css`.

## Deployment

The deployment workflow is included at `docs/deploy-workflow.yml`. It
installs dependencies, builds the site, and deploys `dist/` to GitHub Pages
with `actions/deploy-pages`. It lives in `docs/` because the automation that
rebuilt this site does not have permission to write workflow files.

One-time setup:

1. In GitHub, create the file `.github/workflows/deploy.yml` and paste in the
   contents of `docs/deploy-workflow.yml` (or rename/move that file to
   `.github/workflows/deploy.yml`).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.

After that, every push to `main` publishes automatically. The Astro
`site`/`base` values in `astro.config.mjs` are already set for
`https://gandhiyakshi123.github.io/Portfolio-YakshiGandhi/`.
