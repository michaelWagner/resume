# Mikey Wagner Resume

A React resume and project portfolio built with Vite and Tailwind CSS 4, deployed to GitHub Pages.

## Requirements

- Node.js 22+
- npm 10+

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Vite writes the production site to `dist/`.

## GitHub Pages deployment

The project is configured for the repository site at `https://michaelwagner.github.io/resume/` and uses `HashRouter`, so client-side routes work on GitHub Pages without a custom server-side rewrite. The GitHub Actions workflow builds the app and deploys `dist/` whenever changes are pushed to `master`.

If your default branch is not `master`, update `.github/workflows/deploy.yml` to match it. In the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source.
