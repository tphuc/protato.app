---
name: protato-blog-mdx
description: Write and validate production MDX blog posts for protato.app Next.js blog. Use when drafting, editing, or automating posts under app/blog/markdown/, including frontmatter, images, and internal links.
---

# Protato blog MDX

## Inputs (read first)

- `app/blog/protato-blog-guidelines.txt`
- `app/blog/protato-product-spec.txt`
- `BRAND.md` / `VOICE.md`
- Example posts in `app/blog/markdown/*.mdx`

## Output

Single file: `app/blog/markdown/<kebab-slug>.mdx` with YAML frontmatter and markdown body (no JSX required unless using existing site components).

### Frontmatter template

```yaml
---
title: "Primary Keyword Phrased as Outcome"
publishedAt: "YYYY-MM-DD"
summary: "One sentence, 150–160 chars, includes primary keyword naturally."
keywords: ["primary keyword", "secondary", "secondary", "secondary", "category"]
image: "https://res.cloudinary.com/.../hero.jpg"
previewUrl: "https://example.com/optional-cited-page"
---

`image` — Protato-owned hero (preferred). `previewUrl` — optional; blog index uses `marketing/blog-pipeline/link-previews.json` when `image` is omitted. Run `npm run blog:previews` after adding or changing `previewUrl`. See `protato-blog-reference-media`.
```

### Slug rule

Lowercase, hyphens, derived from title; check no collision in `app/blog/markdown/`.

### Images

- Hero: `image` in frontmatter
- Inline: `![alt describing workflow](url)` — prefer Cloudinary URLs after `seo-blog-assets`
- Pools: `app/blog/images.txt`, `app/blog/images2.txt` for placeholders only

### Links

- Homepage: https://protato.app
- iOS: https://apps.apple.com/app/protato-3d-mockup-generator/id6761607577
- Mac: https://apps.apple.com/app/protato-3d-mockup-studio/id6761610488
- Internal guides: `/guides/<slug>`

### Validation

From repo root:

```bash
node app/blog/frontmatter-check.js app/blog/markdown/<file>.mdx
```

Fix any reported frontmatter errors before marking publishable.

### claude-blog handoff

After MDX is written, run `blog-seo-check` and `blog-analyze` on the file path. Treat reviewer P0 issues as blocking.

### Do not

- Copy RewriteMate automation paths or guidelines (`automation.txt`, `workflow-based-seo.txt` are legacy)
- Invent device models, prices, or features not in `protato-product-spec.txt`