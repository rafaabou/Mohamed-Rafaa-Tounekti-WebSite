# Mohamed Rafaa Tounekti · CV / Portfolio

Multi-language responsive CV site for a DevOps & DevSecOps engineer, built with vanilla HTML/CSS/JS. No build step is required.

## Features

- **4 languages**: Portuguese (default), English, French, and Arabic with RTL support
- **Dark/Light theme** toggle with localStorage persistence
- **Pre-generated PDF downloads** in the active language, each a two-page A4 CV
- **vCard download** for importing contact details
- **JSON Resume endpoints** at `/cv.json` (Portuguese) plus localized `/cv-en.json`, `/cv-fr.json`, `/cv-ar.json`, and `/cv-pt.json`
- QR codes for WhatsApp, this website, LinkedIn, and the website repository
- Responsive layout, reduced mobile overflow, and accessible contact links
- Schema.org structured data and AI-discovery text at `/llms.txt`
- Security contact at `/.well-known/security.txt`
- Dedicated pages for site architecture, case studies, privacy, and an interactive terminal
- Security headers, HSTS, `robots.txt`, and `sitemap.xml`

## Structure

```text
index.html                  — HTML template
css/style.css               — screen and print styles
js/translations.js          — i18n object (EN/FR/AR/PT)
js/script.js                — language switching, theme, downloads, animations
architecture/               — how the site is deployed and secured
cli/                        — interactive client-side terminal
case-studies/               — Problem → Intervention → Result highlights
privacy/                    — privacy notice
assets/pages.css            — shared styles for standalone pages
js/terminal.js              — interactive terminal script
assets/cv/                  — pre-generated CV PDFs
assets/qr/                  — QR code SVGs
assets/contact/             — downloadable vCard
cv.json                     — canonical JSON Resume (Portuguese)
cv-{en,fr,ar,pt}.json       — localized JSON Resume variants
llms.txt                    — concise AI-discovery profile
robots.txt                  — crawler rules and sitemap reference
sitemap.xml                 — HTML page sitemap
_headers                    — security headers for supported static hosts
.well-known/security.txt    — security contact
```

## Usage

Open `index.html` directly or serve the directory with any static web server.
Use the language buttons to switch translations. The **PDF** button downloads the matching pre-generated PDF and defaults to Portuguese; the **vCard** button downloads the contact card.

After changing translated CV content, update every language block, regenerate all four PDFs, and keep `cv.json` consistent with Portuguese content and each `cv-<lang>.json` consistent with that language content. Increment the CSS/JS cache-query versions in `index.html` after changing those assets.

## Author

**Mohamed Rafaa Tounekti**  
[LinkedIn](https://linkedin.com/in/mohamed-rafaa-tounekti) · [GitHub](https://github.com/rafaabou) · rafaabou@gmail.com
