# Tabletop Maker Lab

Free tools for board game designers, creators & publishers.

Live site: <https://tabletopmakerlab.com>

## Purpose

Tabletop Maker Lab is a creator-first planning workbench—not a board-game playing site. It helps tabletop designers, prototype makers, crowdfunding creators, and indie publishers work through game math, physical components, production, crowdfunding, and publishing economics.

The project deliberately avoids invented manufacturer quotes, real-time price claims, accounts, databases, and backend services. Tools should make their assumptions visible and let creators enter project-specific inputs.

## Stack and deployment

- Static HTML, CSS, and vanilla JavaScript only
- GitHub Pages hosting, Cloudflare DNS/CDN
- No framework, build process, database, or backend
- GA4 measurement ID: `G-V25YKRCX01`

The GitHub repository is the single source of truth. Work must remain portable: on any machine, pull this repository and read this file plus `handover.md` before starting.

## Repository map

```text
/
├── index.html, about.html, contact.html, privacy.html
├── tools/        Tools index, 6 workflow hubs, 68 tool pages
│                 + internal QA files (content_audit.py, build_partials.py, *_fixtures.js)
├── guides/       Guides index + 14 guides
├── reference/    Reference index + 9 reference pages
├── assets/css/   site.css (shared) + calculators.css + one stylesheet per tool cluster
├── assets/js/    site.js (navigation, print summaries) + one script per tool cluster
├── assets/og/    Social sharing image (og:image)
├── partials/     header.html, footer.html (source for the static header/footer)
├── research/     Weekly review notes (not published)
├── _config.yml   Excludes internal files from the GitHub Pages build
├── robots.txt, sitemap.xml, llms.txt, CNAME
└── handover.md   Current state (top) and dated work log
```

## Working rules

Before work: check repository status, run `git pull` when needed, read this file and all of `handover.md`, then inspect the existing structure and conventions.

For every public page, include directly in its `<head>`: unique title, meta description, canonical URL, robots meta, viewport, Open Graph basics, favicon, stylesheet, and GA4. Header and footer markup lives in `/partials/` and is inserted statically into every page by `python3 tools/build_partials.py` (run it after editing a partial or adding a page). `assets/js/site.js` only fetches a partial if its slot is empty. SEO head content must never be moved into a partial.

Keep the visual language independent: a professional tabletop creator workshop / prototype lab / publishing workbench, without copying another project or using generic board-game-player imagery. Preserve mobile-first behavior and accessible semantic HTML.

Before handoff: run the fixtures in `tools/*_fixtures.js` with Node and `python3 tools/content_audit.py`, check internal links, HTML validity, duplicate IDs, JavaScript errors, canonical/meta/GA4 coverage, sitemap/robots, and rendered mobile/desktop layouts. Update the current-state section and work log in `handover.md`, commit, and push to `main`. When a shared CSS/JS file changes, bump its `?v=` query in every page that references it.

## Local preview

Use a basic local static server from the repository root (for example, `python -m http.server 8000`) so fetched header/footer partials load correctly. Do not rely on opening HTML files directly from disk.
