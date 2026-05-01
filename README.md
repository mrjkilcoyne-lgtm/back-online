---
realiser: rite-of-creation
created: 2026-05-01T00:00:00Z
parent_mandate: matt — "scaffold the slew, antigravity fills content"
status: scaffolded
---

# BACK Online

Public advocacy landing for **BACK** — Britain, Australia, Canada, Kiwis. The
campaign for restoring free movement among the four Crown realms.

## Stack

- **Astro 5** (static, islands available if needed)
- Hand-rolled CSS (no Tailwind — bespoke type-scale and palette)
- Target host: Vercel (Netlify works too — pure static)

## Local dev

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # static output to ./dist
npm run preview      # preview built site
```

Requires Node 20+.

## Deploy

GitHub Actions builds on every push to `main` / `Doctor`. The Vercel deploy
step in `.github/workflows/deploy.yml` is **commented out** until Matt drops
`VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` into repo secrets.

Manual one-shot:

```bash
npm i -g vercel
vercel --prod
```

## Brand notes

- Palette: deep navy (`#0b1020`), royal blue (`#2540c2`), restrained gold
  accent (`#d4a747`), off-white ink (`#f4f1ea`).
- Typography: serif display (`ui-serif` / Georgia stack), system sans body,
  monospace for the eyebrow / brand mark.
- No carousels, no parallax, no autoplay video.
- `prefers-reduced-motion` honoured.
- Reading-level target: grade 9.

## What is *placeholder* and what is *real*

This whole site is a **scaffold**. Every paragraph of policy copy is wrapped
in `<!-- PLACEHOLDER: ... -->` HTML comments. Layout, type-scale, components,
build pipeline, accessibility primitives — all real. Policy positions, named
endorsers, polling figures — all empty until Matt or a content realiser
fills them.

See `STATUS.md` for the gap list.
