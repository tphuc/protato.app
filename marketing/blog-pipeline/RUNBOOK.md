# Protato SEO & blog automation runbook

## What is installed

| Component | Location |
|-----------|----------|
| [claude-blog](https://github.com/AgriciDaniel/claude-blog) v2.4.1 | `~/.claude/skills/blog` + 31 sub-skills + 5 agents |
| Protato pipeline skill | `.cursor/skills/protato-seo-pipeline/` |
| Protato MDX skill | `.cursor/skills/protato-blog-mdx/` |
| Inbound link outreach | `.cursor/skills/protato-inbound-link-outreach/` |
| Link-building policy | `.agents/skills/link-building/` |
| Brand auto-load | `BRAND.md`, `VOICE.md` at repo root |
| SEO plan | `marketing/seo-content-plan.md` |
| Topic queue | `marketing/blog-pipeline/queue.json` |

Blog index link previews (when MDX has `previewUrl`):

```bash
npm run blog:previews   # writes marketing/blog-pipeline/link-previews.json — commit with content changes
```

Optional Python deps for scoring gates:

```bash
pip install -r ~/.claude/skills/blog/requirements.txt
```

Optional Gate 3 rendering (HTML/PDF/screenshots):

```bash
git clone https://github.com/AgriciDaniel/claude-blog.git /tmp/claude-blog
cd /tmp/claude-blog && ./install.sh --with-presentation
```

## Dashboard (progress UI)

Open **`protato-seo-pipeline-dashboard`** (Canvas, protatoapp) for a minimal vertical flow UI:

- Queue pills (P1 guide/blog) · 7 phases via `computeDAGLayout`
- **Start** / **Next step** / **Skip assets** / **Agent**
- Click a node to run or reset a phase; state persists in the canvas sidecar (`v2`)

Reconcile canvas state with `queue.json` when an item ships (`published`).

## Manual run (each week)

```bash
cd /Users/tbp/Documents/protatoapp
node marketing/blog-pipeline/next-topic.js
```

In Cursor Agent (this repo), paste the printed prompt or say:

> Run **protato-seo-pipeline** for the next queued topic. Use **blog-brief**, **blog-outline**, **blog-write**, **blog-seo-check**, and **blog-analyze**. Save blog drafts to `app/blog/markdown/`. Update queue status to `review`.

Human: product-review UI steps, merge PR, deploy.

## Daily scheduler (installed)

### macOS (local, 09:00 every day)

```bash
cd /Users/tbp/Documents/protatoapp
bash marketing/blog-pipeline/install-daily-scheduler.sh
bash marketing/blog-pipeline/daily-run.sh   # test immediately
```

- **launchd label:** `com.protato.seo-pipeline-daily`
- **Logs:** `marketing/blog-pipeline/scheduler.log`, `scheduler.err.log`
- **Events:** `run-log.jsonl` (`event: daily_scheduler`)
- **Agent prompt file:** `marketing/blog-pipeline/.daily-agent-prompt.txt` (overwritten each run)
- **Notification:** macOS banner with today’s queue `id`

Uninstall:

```bash
launchctl bootout gui/$(id -u)/com.protato.seo-pipeline-daily
rm ~/Library/LaunchAgents/com.protato.seo-pipeline-daily.plist
```

### GitHub Actions (cloud, daily 09:00 ICT)

Workflow `.github/workflows/seo-content-daily.yml` on `cron: 0 2 * * *` (UTC).

- Opens one open `[SEO] Daily run` issue (label `seo`), or **comments** on it with today’s `next-topic.js` JSON
- Requires `seo` + `content` labels to exist on `tphuc/protato.app` (create once in GitHub if missing)

Manual fire: Actions → **SEO content daily** → Run workflow.

### Cursor Automation (optional)

In Automations editor: **cron daily 09:00**, repo `protatoapp`, prompt:

> Read `marketing/blog-pipeline/.daily-agent-prompt.txt` if present, else run `node marketing/blog-pipeline/next-topic.js --json`. Execute `protato-seo-pipeline` through Draft/QA. Set queue status `review` when done.

### Session loop (legacy)

`/loop 1d Run protato-seo-pipeline per RUNBOOK.md` in a pinned protatoapp agent chat.

## After publish

1. Set queue item `status` to `published`
2. Append to `marketing/blog-pipeline/run-log.jsonl`
3. Submit URL in Search Console if new
4. Monthly: GSC export → `blog-decay`

## Roadmap (skills to add later)

- `protato-guide-refresh` — ties seo-content-plan P1 guides to `protato-macos-guide-screenshots`
- GSC → queue refill script when Google Search Console API credentials are in `blog-google setup`