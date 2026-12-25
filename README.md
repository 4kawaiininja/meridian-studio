# Meridian Studio

A high-craft, zero-dependency static studio website engineered with semantic HTML5, modular CSS design tokens, and progressive vanilla JavaScript—deployed publicly with GitHub Actions and GitHub Pages.

[![Live Site](https://img.shields.io/badge/Live%20Site-GitHub%20Pages-b84427?style=flat-square)](https://4kawaiininja.github.io/meridian-studio/)
[![Deploy to GitHub Pages](https://github.com/4kawaiininja/meridian-studio/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/4kawaiininja/meridian-studio/actions/workflows/deploy-pages.yml)
[![CI Validation](https://github.com/4kawaiininja/meridian-studio/actions/workflows/ci.yml/badge.svg)](https://github.com/4kawaiininja/meridian-studio/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-181614?style=flat-square)](LICENSE)
[![Dependencies](https://img.shields.io/badge/Runtime%20Dependencies-0-2c6244?style=flat-square)](#architecture)

**Live Public URL:** [https://4kawaiininja.github.io/meridian-studio/](https://4kawaiininja.github.io/meridian-studio/)

---

## Overview

Meridian Studio is designed as a calm, editorial showcase and reusable starter template for digital product studios, independent engineers, and creative teams. It prioritizes fast global delivery, long-term maintainability, accessibility, and clear documentation right out of the box.

### Key Features

- **Editorial visual system** — Warm *Paper* (light) and *Obsidian* (dark) color themes with persistent preference storage and `prefers-color-scheme` detection.
- **Filterable work archive** — Client-side discipline filtering (`All`, `Product`, `Architecture`, `Identity`, `Web`) with live result announcements.
- **Interactive case study modal** — Full project narratives, deliverables, metrics, and keyboard navigation (`Escape`, `ArrowLeft`, `ArrowRight`) with focus restoration.
- **Accessible capabilities switcher** — Keyboard-navigable vertical tab interface powered by centralized JSON-style configuration in [`js/data.js`](js/data.js).
- **Client perspectives & inquiry workflow** — Testimonial switcher, copy-email utility with toast feedback, and client-side validated inquiry form with prefilled `mailto:` fallback.
- **Zero-build static architecture** — Pure HTML5, CSS3 custom properties, and vanilla ES6+ JavaScript. No bundler, framework lock-in, or runtime dependencies.
- **SEO & publishing foundations** — Semantic landmarks, Open Graph / Twitter metadata, JSON-LD `Organization` schema, custom `404.html`, `robots.txt`, `sitemap.xml`, and `site.webmanifest`.
- **Automated CI & public hosting** — GitHub Actions validates local asset links, manifests, and JavaScript syntax before publishing directly to GitHub Pages.

---

## Project Structure

```text
meridian-studio/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   ├── workflows/
│   │   ├── ci.yml                 # Automated static asset, link & syntax checks
│   │   └── deploy-pages.yml       # Automated GitHub Pages deployment
│   └── PULL_REQUEST_TEMPLATE.md
├── assets/
│   ├── images/
│   │   ├── hero-studio.jpg        # Optimized hero editorial photograph
│   │   ├── work-atelier.jpg       # Identity case study image
│   │   ├── work-forma.jpg         # Architecture case study image
│   │   ├── work-kestrel.jpg       # Web case study image
│   │   └── work-solaris.jpg       # Product case study image
│   └── favicon.svg                # Vector brand mark
├── css/
│   ├── tokens.css                 # Light/dark palettes, typography, spacing & motion
│   └── styles.css                 # Responsive layout & component styles
├── docs/
│   ├── ARCHITECTURE.md            # Technical architecture & accessibility notes
│   ├── CUSTOMIZATION.md           # Rebranding, content & form backend guide
│   └── DEPLOYMENT.md              # GitHub Pages & custom domain setup
├── js/
│   ├── data.js                    # Centralized case studies, capabilities & quotes
│   └── app.js                     # Progressive interactive enhancements
├── .gitignore
├── .nojekyll                      # Serves static files directly on GitHub Pages
├── 404.html                       # Styled fallback error page
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── README.md
├── index.html                     # Primary landing page
├── robots.txt
├── site.webmanifest
└── sitemap.xml
```

---

## Quick Start (Local Preview)

Because the site has zero build steps, you can preview it with any static file server:

```bash
# 1. Clone the repository
git clone https://github.com/4kawaiininja/meridian-studio.git
cd meridian-studio

# 2. Serve locally (choose one)
python3 -m http.server 8080
# or: npx --yes serve -l 8080
```

Then open `http://localhost:8080` in your browser.

---

## Documentation

| Guide | Purpose |
| :--- | :--- |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | File organization, token system, interactive state, and accessibility design |
| [docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md) | How to edit copy, swap photography, customize themes, and connect a form endpoint |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | GitHub Pages workflow configuration, custom domains, and troubleshooting |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Pull request workflow, style guidelines, and verification checklist |
| [CHANGELOG.md](CHANGELOG.md) | Release history and version notes |

---

## Architecture

- **Markup:** Single-`<h1>` semantic HTML5 document with skip links, ARIA roles/labels, and native lazy-loading for below-the-fold images.
- **Styling:** Modular CSS split cleanly between design tokens (`css/tokens.css`) and layout/components (`css/styles.css`). Respects `prefers-reduced-motion` and `prefers-color-scheme`.
- **Content Layer:** Project studies, capability tabs, and testimonials live in `js/data.js`, keeping presentation cleanly decoupled from editable copy.
- **Privacy & Forms:** The inquiry form performs client-side validation only and generates a prefilled `mailto:` draft—no visitor data is transmitted to external servers. The sample email `hello@meridian-studio.example` uses the reserved RFC 2606 `.example` domain.

---

## Deployment

Every push to `main` triggers [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml), which uploads the repository contents as a static artifact and publishes directly to GitHub Pages.

- Public site: `https://4kawaiininja.github.io/meridian-studio/`
- Manual deploy: Run **Actions → Deploy to GitHub Pages → Run workflow**

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for custom domain configuration and fork instructions.

---

## Contributing

Contributions, refinements, and issue reports are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

Released under the [MIT License](LICENSE). Copyright &copy; 2026 `4kawaiininja`.
