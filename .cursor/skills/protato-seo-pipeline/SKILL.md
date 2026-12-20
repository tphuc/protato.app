---
name: protato-seo-pipeline
description: End-to-end SEO content pipeline for protato.app — keyword intent, guide vs blog routing, claude-blog orchestration, guide refreshes, and queue-driven weekly production. Use when planning or executing blog posts, guide SEO refreshes, keyword research, or automated content runs for Protato.
---

# Protato SEO & blog pipeline

Orchestrates **claude-blog** (installed under `~/.claude/skills/blog`) with Protato-specific sources. Run from repo root: `/Users/tbp/Documents/protatoapp` unless noted.

## Before every run

1. Read `BRAND.md`, `VOICE.md`, `marketing/seo-content-plan.md`
2. Read `../protato-marketing/brand/keywords.md` for seed keywords
3. Decide surface:
   - **Guide refresh** → prioritize rows marked P1 in seo-content-plan; use guide production standard in that doc
   - **New blog post** → use pipeline below

## Keyword & intent workflow

| Step | Tool / skill | Output |
|------|----------------|--------|
| 1. Cluster map | `blog-strategy` or `blog-cluster plan` on niche e.g. "3d device mockups for app launch" | Pillar + spokes; align with seo-content-plan table |
| 2. SERP / discourse | `blog-discourse <topic>`; WebSearch for PAA and top 5 URLs | DISCOURSE.md at repo root (optional) |
| 3. Intent label | Manual | `informational` \| `how-to` \| `comparison` \| `commercial` \| `spec-reference` |
| 4. Route | If how-to with UI steps → **guide** under `app/guides/`; else **blog** | Record in `marketing/blog-pipeline/queue.json` |
| 5. Cannibalization | `blog-cannibalization` on `app/blog/markdown` | Do not publish if primary keyword conflicts |
| 6. Brief | `blog-brief "<primary keyword>"` | Brief file in `marketing/blog-pipeline/briefs/` |
| 7. Outline | `blog-outline "<title>"` | SERP-informed H2s |
| 8. Draft | `blog-write` following `app/blog/protato-blog-guidelines.txt` | MDX in `app/blog/markdown/` |
| 9. QA | `blog-seo-check`, `blog-factcheck`, `blog-analyze` | Score ≥ 90 target; fix P0s |
| 10. Schema | `blog-schema` on published MDX if JSON-LD added to site later |
| 11. Assets | `protato-web-graphics` + `protato-blog-reference-media`; `npm run blog:previews` when `previewUrl` is set |
| 12. Decay (monthly) | Export GSC → `blog-decay` | Refresh losers via `blog-rewrite` |

## Protato ideation shortcut

Run the logic in `app/blog/prompt.md` (4-step: angles → dedupe via `GET https://protato.app/api/blogs` → keyword filter → score 3 ideas). Pick winner; append to queue.

## Guide vs blog (hard rules)

- **App Preview legal requirements**, **screenshot pixel dimensions**, **click-by-click Protato UI** → guides only
- **Best tools**, **why screenshots fail**, **Reels strategy** → blog
- Never create a second URL for the same primary intent as an existing guide without GSC/backlink review (see seo-content-plan)

## Weekly automation hook

When the user or a scheduler says "run Protato SEO pipeline":

1. `node marketing/blog-pipeline/next-topic.js` — prints next `queued` item
2. Execute steps 5–9 for that item
3. Mark queue item `draft` → `review` → `published`
4. Append entry to `marketing/blog-pipeline/run-log.jsonl`

## Technical SEO checklist (quarterly)

- `app/sitemap.ts` — truthful `lastModified`, no fabricated dates
- Inspect canonicals, guide index, blog index
- Optional: `blog-google` PSI/CrUX on protato.app key URLs if API configured

## Inbound link requests

If someone asks Protato to add a link, swap links, or publish a page so they can link back, follow `.cursor/skills/protato-inbound-link-outreach/SKILL.md` before drafting a reply or creating content.

## Python deps (claude-blog scoring)

If analyze/factcheck scripts fail, from claude-blog clone: `pip install -r requirements.txt` (Python 3.11.5+). Optional hero/screenshots: reinstall with `./install.sh --with-presentation`.