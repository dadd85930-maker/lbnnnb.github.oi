# XIAOHUA AI Universe Portfolio

An immersive React + Vite portfolio site built as a full-screen universe navigation system.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

The build output is generated in `dist/`. The Vite `base` option is set to `./`, so the project can be deployed under a GitHub Pages repository path without changing asset URLs.

## GitHub Pages

This repo includes `.github/workflows/deploy.yml`. After pushing to the `main` branch, enable GitHub Pages with **Build and deployment: GitHub Actions** in the repository settings.

## Editing Content

Most portfolio labels, summaries, project cards, belief statements, and gallery placeholders live in:

```text
src/data.js
```

Main visual styling and animation controls live in:

```text
src/styles.css
```
