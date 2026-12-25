# Hoang Huu Bach — Applied AI & Machine Learning

An English portfolio built with Astro and published on GitHub Pages. Case studies: HeartCare AI, BQuant, MHPE and BiodiversityVN.

## Local development

Prerequisites: Node.js 24 and pnpm 11.19.0.

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://127.0.0.1:4321/`.

```powershell
pnpm build
pnpm preview
```

The generated website is in `dist/`. Serve that folder with an HTTP server; opening a generated HTML file directly may prevent root-relative assets and navigation from resolving.

## Edit the content

- `src/data/projects.js`: project case studies (in display order), experience, publications and skills.
- `public/figures/`: project illustrations. Add a file (for example `heartcare.webp`, 16:10) and set the project's `image` in `src/data/projects.js`; until then a colour panel with the project name is shown.
- `src/components/ProjectCard.astro`, `src/components/Visual.astro`: the project card and its illustration slot.
- `src/pages/index.astro`: homepage.
- `src/pages/research.astro`: education and research introduction.
- `src/pages/resume.astro`: resume and contact page.
- `src/styles/global.css`: typography, colors, and responsive layouts.
- `cv/Hoang_Huu_Bach_CV.tex`: CV source (moderncv). Build with `xelatex` and copy the PDF to `public/assets/Hoang_Huu_Bach_CV.pdf`.

## GitHub Pages

Website: **[https://h2bach.github.io/](https://h2bach.github.io/)**. Source repository: [h2bach/h2bach.github.io](https://github.com/h2bach/h2bach.github.io).

GitHub Pages uses **GitHub Actions** as its publishing source. The workflow builds and deploys every push to `main`; it can also be started manually from the Actions tab.

After editing the source or replacing the CV, publish updates from this repository:

```powershell
git add .
git commit -m "Update portfolio"
git push
```

Check the deployment workflow in the Actions tab, then confirm the published pages and CV download.

For a differently named repository, set `PORTFOLIO_BASE` to `/<repository-name>/` during the build and update the workflow environment. Internal links use Astro's configured base.

Deployment configuration follows the [official Astro GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/).

## Included pages

Home, work, HeartCare AI, BQuant (with the VN30 market report), MHPE, BiodiversityVN, research, CV, and a 404 page. Project repository links and publication links lead to external primary material. No backend or credentials are needed for the site.
