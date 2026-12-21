# Zenith website (zenithglobal.io)

Hosted on GitHub Pages straight from this repo: branch `main`, folder `docs/`. No Lovable.

**Every change, every time:**
1. Edit the source in `src/` (blog posts: `src/data/blogPosts.json`, images: `public/media/`).
2. Run `bun install` (first time) then `bun run build:pages`. This rebuilds the site into `docs/`.
3. Commit everything, including `docs/`, and push to `main`. The site is live in about a minute.

Never push source changes without rebuilding `docs/`, or the live site will not change.
Contact form and readiness-score leads email lavine@ and shreyas@zenith-grp.co via FormSubmit (`src/lib/sendContact.ts`).

**Content notes (Dec 2026 redesign):**
- NextGen gallery: copy photos into `public/media/nextgen/` and list them in `src/content/nextgen-photos.json` as `{ "src": "/media/nextgen/x.jpg", "alt": "...", "caption": "..." }`. The gallery hides itself while the list is empty.
- "Where our people have worked" logos: `public/media/logos/` (sources in CREDITS.txt), configured in `src/v2/data/people.ts`. A logo shows only if the firm appears in a bio in `src/content/team.json`.
- Industry divisions: `src/content/divisions.json`. Footer securities disclosure: `src/content/disclosures.json` (renders nothing while empty).
- Blog posts kept at their URL but hidden from listings and the sitemap (noindex): `src/data/hiddenPosts.json`.
