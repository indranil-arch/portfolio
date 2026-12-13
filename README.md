# Indranil Guria — Portfolio

React + TypeScript + Vite + Tailwind v4 + Motion + Lucide.

## Run locally
```
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Update content
- All text, links, roles, projects and events: `src/data/site.ts` (set `site.email`, fill project details, remove `review: true` once confirmed).
- Photos: `public/photos/` (see the README there). Social image: `public/og-image.jpg` (1200×630).
- Project screenshots: add real images to `public/projects/` and set `screenshot` on the project.

## Deploy
**Vercel / Netlify (easiest):** push to GitHub, import the repo, framework "Vite", build command `npm run build`, output `dist`.

**GitHub Pages:** build, then publish `dist/` (set `base` in `vite.config.ts` if serving from a sub-path).

After deploying, update the `og:image` / `twitter:image` in `index.html` to absolute URLs and add `<meta property="og:url">`.
