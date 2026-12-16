# Bing indexing recovery - 2026-12-17

## Observed baseline

- Bing `site:oxygenai.top` returned unrelated results; `OxygenAI Lab` returned competitor domains and omitted the official site.
- Bing `site:prima.oxygenai.top` and `Prima OxygenAI` returned no official result.
- Real bingbot requests in the HK access log last reached the site on 2026-12-03. `/robots.txt` returned 404 at that time and the homepage response contained no indexable page body.
- Before this fix, every official page returned an empty React root with no H1 or paragraph in the original HTML.
- Unknown URLs and XML-style verification paths returned `200 text/html`, creating soft-404 signals.
- `www.oxygenai.top` served a duplicate 200 page instead of redirecting to the canonical apex host.

## Changes

- [x] Render every sitemap HTML entry at build time with real headings, copy and navigation.
- [x] Add Organization, WebSite and WebPage JSON-LD; add SoftwareApplication on Prima.
- [x] Add the canonical sitemap declaration to both robots files.
- [x] Add a public IndexNow key and submission script.
- [x] Add strict server-side 404 handling and canonical host redirects.
- [ ] Deploy both static sites and Nginx configuration.
- [ ] Submit all sitemap URLs through IndexNow.
- [ ] Verify live raw HTML, 404 status, robots, IndexNow key and rendered pages.

## Verification

- `npm run lint`: passed for both sites.
- `npm run build`: passed; Oxygen prerendered 40 HTML entries and verified 37 sitemap routes; Prima prerendered 14 entries and verified all 14 sitemap routes.
- Prima `npm run test:gate`: 9/9 passed.
