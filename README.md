# Neon Syndicate

A responsive cyberpunk creator hub for socials, the featured indie game, and extra projects.

## Customize

All public copy, links, game metadata, roadmap milestones, devlog posts, and side projects live in one file:

```text
src/data/site.ts
```

Update the creator handle, social URLs, Discord invite, Echoes showcase copy, Roninlord artwork paths, roadmap, devlog, and contact details there. The layout reads from that config, so you should not need to edit components for routine content changes.

## Run locally

```bash
npm install
npm run dev
```

The dev server listens on `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

The production build uses a relative Vite base, so the same `dist/` output works at the domain root and at `https://roninlord.github.io/neon-syndicate/`. Pushes to `main` deploy `dist/` with `.github/workflows/deploy-pages.yml`.
