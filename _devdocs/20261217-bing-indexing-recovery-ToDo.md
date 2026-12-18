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
- [x] Deploy both static sites and Nginx configuration.
- [x] Submit all sitemap URLs through IndexNow.
- [x] Verify live raw HTML, 404 status, robots, IndexNow key and rendered pages.
- [x] Add and verify both sites in Bing Webmaster Tools.
- [x] Submit both sitemaps and the complete sitemap URL sets.

## Verification

- `npm run lint`: passed for both sites.
- `npm run build`: passed; Oxygen prerendered 40 HTML entries and verified 37 sitemap routes; Prima prerendered 14 entries and verified all 14 sitemap routes.
- Prima `npm run test:gate`: 9/9 passed.
- IndexNow accepted 37 Oxygen URLs and 14 Prima URLs with HTTP 202.
- Live `oxygenai.top` home raw HTML: 33,370 bytes, one H1, 32 paragraphs, JSON-LD and static content.
- Live Prima home and key product pages expose one H1, static paragraphs and JSON-LD before hydration.
- Unknown paths on both origins return 404; `www.oxygenai.top` redirects 301 to the apex.
- Nginx configuration test and OpenResty reload passed.

## Deployment

- Oxygen commit: `2f09c60`.
- Prima commit: `25009b2`.
- Oxygen backup SHA-256: `f4c71c641c436ea6b51e64384de05fcc6d683baa18f6dcc97c9167a4d9d87698`.
- Prima backup SHA-256: `19787f96ffc1b33d25df81b5ad54c750cef50663ee30eb55cca9d21ccdc56b02`.
- Bing Webmaster XML verification file:
  `/opt/1panel/www/sites/oxygenai.top/index/BingSiteAuth.xml`.
- Bing Webmaster shows both `oxygenai.top` and `prima.oxygenai.top` as added.
- Both sitemap submissions show `Submitted / Processing`.
- OxygenAI URL Submission accepted 37 URLs; Prima accepted 14.
- URL Inspection reports `Indexed successfully`, `No SEO/GEO issues found`, and two markup types for both homepages.
- Re-indexing was requested for both homepages.

## Remaining external state

- Bing already reports both homepages as indexed with no SEO/GEO issues, but public `site:` results are regional/personalized and may lag the backend state.
- The current `CLOUDFLARE_API_TOKEN` cannot access the `oxygenai.top` zone (cache purge returned 401). Origin and cache-busted robots files are correct; the previously cached edge copy expires on its original four-hour TTL unless a purge-capable token is supplied.
