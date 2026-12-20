# Zenith website (zenithglobal.io)

Hosted on GitHub Pages straight from this repo: branch `main`, folder `docs/`. No Lovable.

**Every change, every time:**
1. Edit the source in `src/` (blog posts: `src/data/blogPosts.json`, images: `public/media/`).
2. Run `bun install` (first time) then `bun run build:pages`. This rebuilds the site into `docs/`.
3. Commit everything, including `docs/`, and push to `main`. The site is live in about a minute.

Never push source changes without rebuilding `docs/`, or the live site will not change.
Contact form and readiness-score leads email lavine@ and shreyas@zenith-grp.co via FormSubmit (`src/lib/sendContact.ts`).
