# kavya-gouda.blog

Personal site built with [Astro](https://astro.build) and hosted on Netlify. Domain: `kavya-gouda.blog` (registered at Hostinger).

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serve the built site
```

Node 22 or newer.

## Add a post

Create `src/content/blog/<slug>.md`:

```md
---
title: "My post"
date: 2026-12-10
tags: ["MLOps", "Kubernetes"]
---

Content in Markdown.
```

- `draft: true` hides a post from the production build.
- `externalUrl: "https://..."` turns the entry into a link to a post hosted elsewhere (no body needed).
- Images go in `public/img/` and are referenced as `/img/name.png`.

## Add a project

Create `src/content/projects/<slug>.md` with `title`, `summary`, `year`, `order`, `status` (`Shipped`, `Lab`, `Learning`, `Building`), `stack` and an optional `repo`.

## Other content

- Navigation, email and social links: `src/data/site.ts`
- Roadmap: `src/pages/roadmap.astro`
- Resources: `src/pages/resources.astro` (files in `public/resources/`)
- Colors, fonts and spacing: top of `src/styles/global.css` (design reference: `openresidency-reference/DESIGN-REFERENCE.md`)

## Deploy

Netlify builds on every push (`netlify.toml`): `npm run build`, publish `dist`. Branch pushes get preview URLs. Old `post.html?slug=` links are redirected in `netlify.toml`.
