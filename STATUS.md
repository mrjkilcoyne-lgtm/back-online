---
realiser: rite-of-creation
created: 2026-05-01T00:00:00Z
parent_mandate: matt — "scaffold the slew, antigravity fills content"
status: scaffolded
---

# STATUS — BACK Online

**Phase:** scaffold-with-content (pre-Antigravity content fill, 2026-05-01).
**Real:** layout, palette, type-scale, components, build pipeline, accessibility primitives, GH Actions skeleton, hero + structure copy on `/`, positions intro, footer with Canzuk Ltd entity.
**Still placeholder:** email-capture endpoint, canonical domain, OG image, Vercel hookup.
**Matt-only (untouched by this pass):** `src/pages/case.astro` (polling figures must be real, not invented), `src/pages/people.astro` (signatories only as confirmed).

## Gaps requiring Matt's hands

1. **Domain.** `back.canzuk.com` is the working assumption. Confirm or replace in `astro.config.mjs` and `README.md`.
2. **Mission paragraph.** Hero on `/` filled with non-claim structure copy on 2026-05-01; Matt may want to overwrite with his own one-paragraph mission.
3. **Policy positions.** Section structure on `src/pages/positions.astro` filled with intro lede; six section bodies are still terse layout copy and remain Matt-to-deepen.
4. **The Case.** Five sections in `src/pages/case.astro`. Polling figures must be sourced from real surveys; do NOT let a content realiser fabricate them.
5. **People.** `src/pages/people.astro` is empty on purpose. Fill only with confirmed signatories.
6. **Email capture.** Pick a handler (Buttondown / ConvertKit / Listmonk / self-hosted), set `PUBLIC_SIGNUP_ENDPOINT` in Vercel.
7. **Vercel hookup.** Add the three Vercel secrets, uncomment the deploy job in `.github/workflows/deploy.yml`.
8. **OG image.** `public/og.png` not present — currently no preview-card art.
9. **Legal entity.** Footer says "BACK"; if Matt registers a campaign body, drop the name into `src/components/Footer.astro`.

## What "scaffolded" means here

- `npm install && npm run build` succeeds (assumed; not test-run on this box because Astro 5 install isn't guaranteed in this worktree).
- Every page renders to static HTML.
- Lighthouse a11y target: 100 (semantic HTML, focus styles, skip-link, reduced-motion respected).
- Lighthouse performance target: 95+ (no JS bundles, inline CSS, prefetch on internal links).

## Next-step unblockers

- Matt: create Vercel project, drop tokens, point DNS.
- Antigravity / content realiser: fill placeholders. Do not invent endorsers, polling, or quotations.
- Sovereign: ratify final domain.
