# Architecture

Meridian Studio is intentionally built with zero runtime dependencies and zero build tools. Every asset served by GitHub Pages is directly inspectable, fast to parse, and easy to maintain for years.

## Layer Breakdown

| Layer | Files | Responsibility |
| :--- | :--- | :--- |
| **Document & SEO** | `index.html`, `404.html`, `robots.txt`, `sitemap.xml`, `site.webmanifest` | Semantic HTML5 landmarks, Open Graph / Twitter metadata, JSON-LD `Organization` schema, skip link, and progressive inline theme bootstrap |
| **Design Tokens** | `css/tokens.css` | Central palette definitions (`Paper` light & `Obsidian` dark), fluid type scale (`clamp()`), spacing scale, border radii, shadows, and easing curves |
| **Presentation** | `css/styles.css` | Responsive CSS Grid/Flexbox layouts, interactive states, modal/drawer overlays, focus styles, scroll-reveal choreography, and reduced-motion fallbacks |
| **Content Data** | `js/data.js` | Structured arrays for `projects`, `capabilities`, and `testimonials` attached to `window.MERIDIAN_DATA` |
| **Behavior** | `js/app.js` | Theme toggle persistence, scroll-spy header, mobile drawer, category filtering, accessible case study modal, keyboard-navigable tabs, testimonials switcher, copy-to-clipboard, live UTC clock, and form validation |
| **Media** | `assets/favicon.svg`, `assets/images/*.jpg` | Vector brand icon and optimized progressive JPEGs (`113–140 KB` each) with explicit `width`/`height` attributes |

## Design Decisions

### Why No Build Step?
- Cloning the repository gives you a working site immediately—no `node_modules`, bundler upgrades, or broken plugin chains.
- GitHub Pages serves the exact committed files within seconds.
- Editing copy or adding a case study requires only changing `js/data.js` and pushing to `main`.

### Theme Flash Prevention
A small inline script in `<head>` reads `localStorage.getItem("meridian-theme")` (falling back to `prefers-color-scheme`) and sets `data-theme` on `<html>` before the stylesheet renders, preventing any light-to-dark flash on page load.

### Accessibility Architecture
- Single `<h1>` on each page with ordered heading hierarchy (`h1` → `h2` → `h3`).
- Keyboard-accessible **Skip to main content** link.
- Explicit ARIA roles for tabs (`role="tablist"`, `role="tab"`, `role="tabpanel"` with arrow-key navigation), dialogs (`role="dialog"`, `aria-modal="true"` with `Escape` close and focus restoration), and live regions (`aria-live="polite"` for filter count, toast messages, and form feedback).
- Full `@media (prefers-reduced-motion: reduce)` handling disabling transitions and revealing elements immediately.

### Privacy & Security
- Zero tracking scripts, cookies, or third-party analytics.
- External links use `rel="noopener noreferrer"`.
- Contact form performs local validation and builds a prefilled `mailto:` draft; no data leaves the visitor's browser unless they explicitly choose to send via their email client.
