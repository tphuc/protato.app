---
name: protato-blog-reference-media
description: Create or source hero and inline images when a blog post references another app, site, or URL — Protato captures, editorial composites, OG preview cache, WebP, and Cloudinary. Use with previewUrl frontmatter and comparison or partner-link posts.
---

# Protato blog reference media

Use when a post cites an external product (e.g. pricing guide, competitor, partner) and needs **owned** visuals plus optional **index card preview** from that URL.

Read first: `protato-web-graphics`, `protato-blog-mdx`, `protato-seo-pipeline`, `BRAND.md`.

## Ownership order (best → acceptable)

1. **Protato UI** — screen recording or export in a 3D device (`protato-macos-guide-screenshots`, Protato app).
2. **Your composite** — browser screenshot of the cited page, cropped with caption; or a simple diagram (workflow, comparison table graphic) you authored.
3. **OG preview cache** — fetch metadata only; use for blog index cards, not as permanent inline hero without re-hosting.
4. **Stock / licensed** — only when the subject is generic (not a trademarked UI you cannot show).

Do not persist hotlinked third-party images as the long-term `image:` frontmatter without downloading and uploading to Cloudinary.

## Frontmatter

```yaml
image: "https://res.cloudinary.com/.../hero.webp"   # preferred — Protato-owned
previewUrl: "https://example.com/page-you-cite"     # optional — index card fallback
```

Rules:

- Set **`image`** when you have a Cloudinary URL after the pipeline below.
- Set **`previewUrl`** when the post’s editorial hook is tied to that URL and you want the **blog index** to show its OG image until `image` exists.
- Run `npm run blog:previews` and commit `marketing/blog-pipeline/link-previews.json`.

## Pipeline

### A. Reference page (web app / marketing site)

1. Open the URL in **cursor-ide-browser** (or sanctioned capture tool).
2. Screenshot the **smallest useful crop** (pricing table, hero, feature callout) — not full-page scrapes.
3. Add a short **caption in MDX** naming the source and date checked.
4. Convert and upload:

```bash
/Users/tbp/local-tools/webp-web --ui --role hero ./capture.png
/Users/tbp/local-tools/file-rename ./capture.webp
/Users/tbp/local-tools/cloudinary-upload <renamed>.webp protato
```

5. Paste URL into `image:` and optional inline `![alt](url)`.

### B. Index preview only (fast)

1. Add `previewUrl` to frontmatter (no `image` required for index).
2. From repo root: `npm run blog:previews`
3. Commit `link-previews.json`.
4. Later replace with owned `image` via pipeline A; keep `previewUrl` for attribution context if useful.

### C. Promote OG image to owned asset (optional)

1. After `blog:previews`, copy cached `entries[url].image` to a temp file (curl).
2. Run webp-web + Cloudinary; set `cardImage` in `link-previews.json` manually or extend sync script when automating.

## MDX embed

- Inline references: markdown image with descriptive **alt** (workflow, not “screenshot”).
- External links: body link to the live page; `previewUrl` is for cards and pipeline, not a substitute for citation in prose.

## Legal / brand

- Editorial comparison and citation are fine; do not imply endorsement by the referenced brand.
- No fake UI; do not edit third-party screenshots to change their product claims.
- App Store and Apple assets: follow Apple marketing guidelines when Apple is the subject.

## QA

- [ ] `image` is Cloudinary or `/public` for heroes that must not break
- [ ] `previewUrl` synced in `link-previews.json` if used
- [ ] `npm run build` passes
- [ ] Blog index shows card art (owned or cached preview)