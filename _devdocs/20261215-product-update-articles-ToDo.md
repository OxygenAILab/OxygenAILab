# Product update article gap closure - 2026-12-15

## Scope

- [x] Add bilingual article pages for the five product updates that only had
      placeholder destinations.
- [x] Ground the OxygenVeriflow article in the OxygenChallenge OV-01 lab
      implementation and keep legal age/KYC claims out of scope.
- [x] Route home, product news, company news, release notes, and RSS entries to
      the new article pages.
- [x] Add trailing-slash redirects, Vite inputs, page titles, metadata, and
      sitemap entries.
- [x] Build, lint, browser-check desktop/mobile, and verify bilingual content.

## Articles

- [x] OxygenVeriflow age-range experiment.
- [x] Prima public beta.
- [x] Prima Beta testing.
- [x] Prima Beta research.
- [x] SparkPlan and PrimaPlan pricing.

## Verification

- `npm run lint`: passed.
- `npm run build`: passed; only the existing over-500 kB main-chunk warning.
- Desktop and 390x844 browser checks: no horizontal overflow or broken media.
- Chinese and English article bodies both render through the language switch.
- Product feed, company news, release notes, sitemap, RSS, and footer navigation
  point to the five new pages.

## Deployment

- Production commit: `6cebc4b`.
- HK live assets: `main-DsU94j9o.js`, `main-DawrZNdz.css`.
- Pre-deploy backup:
  `/opt/1panel/www/sites/oxygenai.top/backups/index-before-20261215-product-updates-060529.tar.gz`.
- Backup SHA-256:
  `ef8388728a9396526f1a150294bcd6bf8bdc175684d251e1a3f7128786d989f9`.
- The verified old release directory and temporary upload archive were removed;
  the compressed production backup was retained.
