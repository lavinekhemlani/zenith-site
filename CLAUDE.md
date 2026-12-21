# Zenith website (zenithglobal.io)

Hosted on GitHub Pages straight from this repo: branch `main`, folder `docs/`. No Lovable.
Pushing to `main` publishes the live site. **Never push or merge to `main` without Lavine's explicit go.**

**Every change, every time:**
1. Work on a branch (for example `site/<topic>`), never on `main`.
2. Edit the source in `src/` (blog posts: `src/data/blogPosts.json`, images: `public/media/`).
3. Run `bun install` (first time) then `bun run build:pages`. This rebuilds the site into `docs/` (expect "N/N routes prerendered").
4. Commit everything, including `docs/`, and push the branch. Show Lavine screenshots.
5. Only when Lavine says go: merge to `main`. The site is live in about a minute.

Never push source changes without rebuilding `docs/`, or the live site will not change.

**Forms:** the contact form and the readiness-score "send us your score" go through FormSubmit, the same way midascfo.com does (`src/lib/sendContact.ts`: posts to formsubmit.co/ajax/lavine@zenith-grp.co with `_cc` shreyas@zenith-grp.co and a `_honey` honeypot). The FormSubmit inbox is activated. If a send fails, the form offers the same note as a prefilled email (`src/lib/mailto.ts`). The readiness score is never gated: the full result always shows. WhatsApp: https://wa.me/971508874608 (Contact page and footer).

**Design:** matches the Zenith deck (`cockpit/design/zenith-slides/deck.css`): ink #161616, paper #FBFBF8, panel #F4F3F0, mute #5E5D59, rule #CFCDC7; Inter Light for headlines and body, IBM Plex Mono for labels and numbers; cards are a 2px ink top rule plus a mono tag; dark ink sections; no colour accent. Accordions are `<details>` (text stays in the HTML).

**Copy (Lavine, 21 Dec 2026: "dont like the new text"):** the wording is the original site's (Shreyas's). Do not rewrite copy; restyle only. New sections reuse original phrasing wherever it exists. Client names are allowed (21 Dec 2026), no live deal terms. Bloxley is a named FIG and Credit case study.

**Structure:** three core businesses (Investment Banking, Office of the CFO, Investment Management), then Community and Impact at `/community-and-impact` (NextGen first, then Impact; `/nextgen` and `/community` redirect there). The Impact line in `platform.json` (community.impact) is a placeholder until Lavine supplies his words.

**Compliance:** never say or imply Zenith is a broker-dealer, FINRA member or SEC-registered. Do not mention TradePro until its compliance team supplies the wording. Say "credit", never "debt advisory". No client names, no made-up numbers.

**Content notes (Dec 2026 redesign):**
- NextGen gallery: copy photos into `public/media/nextgen/` and list them in `src/content/nextgen-photos.json` as `{ "src": "/media/nextgen/x.jpg", "alt": "...", "caption": "..." }`. The gallery hides itself while the list is empty.
- "Where our people have worked" logos: `public/media/logos/` (sources in CREDITS.txt), configured in `src/v2/data/people.ts`. A logo shows only if the firm appears in a bio in `src/content/team.json`.
- Industry divisions: `src/content/divisions.json`. Footer securities disclosure: `src/content/disclosures.json` (renders nothing while empty).
- Division pages lead with the original sector line (`line`, from the old industry h1) and lede in `src/content/divisions.json`.
- NextGen "Next gathering": `src/content/nextgen-events.json` as `[{ "date": "2027-02-12", "city": "Dubai", "label": "Thursday 12 February, Dubai" }]`. Hidden while empty or past.
- LinkedIn: the `linkedin` field per person in `src/content/team.json` (card link and JSON-LD sameAs).
- Main CTA is "Book a credit review"; Investment Banking pages keep "Discuss a mandate".
- Blog posts kept at their URL but hidden from listings and the sitemap (noindex): `src/data/hiddenPosts.json` (empty now; Bloxley is back).
