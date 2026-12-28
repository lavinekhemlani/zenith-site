# Zenith website (zenithglobal.io)

Hosted on GitHub Pages straight from this repo: branch `main`, folder `docs/`. No Lovable.

**Every change, every time:**
1. Edit the source in `src/` (blog posts: `src/data/blogPosts.json`, images: `public/media/`).
2. Run `bun install` (first time) then `bun run build:pages`. This rebuilds the site into `docs/`.
3. Commit everything, including `docs/`, and push to `main`. The site is live in about a minute.

Never push source changes without rebuilding `docs/`, or the live site will not change.
Contact form and readiness-score leads email lavine@ and shreyas@zenith-grp.co via FormSubmit (`src/lib/sendContact.ts`).

## Release schedule (publish-date gate)
`src/content/release-schedule.json` maps a route (`/some-tool` or `/insights/<slug>`) to the day it goes live (`YYYY-MM-DD`). A route not in the file is always live; `{}` means everything is live. A route dated after the build date (today in UTC+4, or `RELEASE_DATE=YYYY-MM-DD`) is left out of the build completely: no page, sitemap entry, llms.txt line, index row, link from a live page, or client route. A scheduled post shows its release date and carries it as `datePublished`. The gate is `scripts/release.mjs`.
- Write a plan: `bun run scripts/release-plan.ts --start 2026-12-29` (one post a day, tools stay live). `--per-day N`, `--tools` (tool and post together), `--order insights`, `--dry-run`, `--clear`, `--status`.
- Releasing is a rebuild: `bun run build:pages` on the day, then commit `docs/` and push `main` as usual. Nothing is released until that runs.
