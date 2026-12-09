# CV / Portfolio Website

A static, multilingual CV and portfolio site built with vanilla HTML, CSS, and JavaScript. No build step is required.

## Reading order

Read the repository in this order:

1. `index.html` — page structure and the IDs used by translations and behavior. The `pt/`, `en/`, `fr/`, and `ar/` folders contain generated copies of this page and of every standalone page for language-prefixed URLs (for example `/ar/architecture/`); regenerate them after changing any template.
2. `js/translations.js` — all user-facing text in Portuguese, English, French, and Arabic.
3. `js/script.js` — language switching, theme persistence, downloads, and animations.
4. `css/style.css` — screen and print styles.
5. `architecture/` — deployment and security model.
6. `case-studies/` — experience highlights in Problem → Intervention → Result form.
7. `artigos/` — long-form articles, starting with the Portuguese CI/CD security guide.
8. `privacy/` — data storage and analytics notice.
9. `cli/` and `js/terminal.js` — client-side interactive terminal with localized output.
10. `pt/`, `en/`, `fr/`, `ar/` — generated copies of every page above; compare a copy against its source template to see the language-prefix rules.

## Repository map

```text
index.html                  — main page (defaults to Portuguese)
pt/, en/, fr/, ar/          — generated language pages (home plus architecture, cli, case-studies, privacy, artigos)
architecture/               — deployment and security overview
case-studies/               — Problem → Intervention → Result highlights
artigos/                    — long-form articles (Portuguese first)
privacy/                    — privacy notice
cli/                        — interactive client-side terminal
projects/                   — public GitHub repositories snapshot page
scripts/update_projects.py  — refreshes projects.json from the GitHub API
.github/workflows/          — weekly projects snapshot workflow
css/style.css               — site and print styles
assets/pages.css            — shared styles for standalone pages
js/translations.js          — user-facing text in EN/FR/AR/PT
js/script.js                — language switching, theme, downloads, animations
js/terminal.js              — terminal page behavior
assets/cv/                  — pre-generated PDFs
assets/qr/                  — QR code SVGs
assets/contact/             — downloadable vCard
assets/og/                  — social preview images (1200×630, one per language)
assets/photo.webp           — profile photo in WebP (JPG fallback at the repository root)
exports/                    — CV exports in TeX and DOCX, one file per language
cv.json                     — default JSON Resume in Portuguese
cv-{en,fr,ar,pt}.json       — localized JSON Resume variants
llms.txt                    — concise machine-readable profile
robots.txt                  — crawler rules (including AI crawlers) and sitemap reference
sitemap.xml                 — HTML page sitemap
_headers                    — security headers for supported static hosts
.well-known/security.txt    — security contact
```

## Tool ownership

| Area | Tool / file | Owner role | Change rule |
|---|---|---|---|
| Page structure | `index.html` | Frontend maintainer | Keep element IDs stable; update cache query versions when linked assets change. |
| Language pages | `pt/`, `en/`, `fr/`, `ar/` | Frontend maintainer | Regenerate from the source templates after changes; each copy needs absolute asset paths, its own canonical, and fully localized body text, navigation, title, language, and direction. Home copies also need their OG image. Do not add `<base>` — the CSP (`base-uri 'none'`) blocks it. |
| Translations | `js/translations.js` | Content maintainer | Update all four language blocks together. |
| Runtime behavior | `js/script.js` | Frontend maintainer | Keep storage access guarded and avoid new global dependencies. |
| Print output | `css/style.css` | Frontend maintainer | Preserve the two-page A4 print layout. |
| Terminal page | `js/terminal.js` | Frontend maintainer | Keep commands client-side and output text-only; output language follows the URL language prefix. |
| Standalone pages | `architecture/`, `case-studies/`, `privacy/`, `cli/`, `projects/`, `artigos/` | Content maintainer | Keep navigation paths correct, bodies fully translated in every language copy, and content evidence-based. New articles need BlogPosting JSON-LD, a sitemap entry, and a link from the related page. |
| Projects snapshot | `scripts/update_projects.py`, `projects.json`, `.github/workflows/update-projects.yml` | Release manager | Regenerate `projects.json` by running the script; the weekly workflow commits changes to `main`. |
| Downloadable assets | `assets/cv/`, `assets/contact/`, `assets/qr/` | Asset maintainer | Regenerate dependent assets after content changes. |
| Machine-readable data | `cv.json`, `cv-{en,fr,ar,pt}.json`, `llms.txt` | Data maintainer | Keep JSON in sync with the corresponding language content. |
| Deployment | Cloudflare | Release manager | Deploy from `main`; do not publish credentials or document numbers. |
| Security headers | `_headers`, CSP meta tags, `.well-known/security.txt` | Security maintainer | Test changes in a browser before merging. |

## Contribution guidance

1. Create a feature branch.
2. Update all four language blocks when changing user-facing CV text, and translate the full body of any standalone page that changes — in the source template and in every `pt/`, `en/`, `fr/`, `ar/` copy.
3. Regenerate all four PDFs when print-visible content changes.
4. Keep `cv.json` in Portuguese and each `cv-<lang>.json` in its own language.
5. Increment CSS/JS cache-query versions in `index.html` when those files change.
6. Verify every page in a real browser after the update — root, each language prefix (`/pt/`, `/en/`, `/fr/`, `/ar/`) with every subpage under it, RTL layout, mobile overflow, print output, and browser errors. Fix any broken page before finishing.
7. Do not commit secrets, API tokens, CPF/CTPS numbers, or private document data.
8. Keep a changeset focused; separate content updates from structural changes.
9. Base claims only on verifiable work already shown in the repository or CV; do not add invented clients, metrics, certifications, or employers.

## Releases

Published updates come from `main` through Cloudflare. For fixed snapshots, use the repository's GitHub Releases page.

## Local usage

Open `index.html` directly or serve the repository with any static file server. The PDF button downloads the active locale's pre-generated PDF and defaults to Portuguese; the vCard button downloads the contact card.
