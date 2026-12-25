# Customization Guide

This guide covers how to adapt Meridian Studio for your own brand, portfolio, or product launch in minutes.

## 1. Edit Brand Identity & Metadata

Update the following references in [`index.html`](../index.html) and [`404.html`](../404.html):
- `<title>`, `<meta name="description">`, and `<link rel="canonical">`
- Open Graph (`og:*`) and Twitter (`twitter:*`) tags
- The JSON-LD `Organization` block near the bottom of `<head>`
- Header/footer brand wordmark and SVG mark (`assets/favicon.svg`)
- Repository/documentation URLs pointing to `4kawaiininja/meridian-studio`

Also update:
- [`robots.txt`](../robots.txt) — update the `Sitemap:` URL
- [`sitemap.xml`](../sitemap.xml) — update `<loc>` and `<lastmod>`
- [`site.webmanifest`](../site.webmanifest) — update `name`, `short_name`, and `theme_color`

## 2. Update Case Studies, Capabilities & Testimonials

All dynamic content lives in [`js/data.js`](../js/data.js).

### Adding a New Case Study
Append an object to `window.MERIDIAN_DATA.projects`:

```js
{
  id: "unique-slug",
  index: "05",
  title: "Project Title",
  category: "web", // matches filter button data-filter value
  categoryLabel: "Web",
  year: "2027",
  client: "Client Name",
  role: "Design & Engineering",
  timeline: "6 Weeks",
  image: "assets/images/my-project.jpg",
  imageAlt: "Clear description of the image for screen readers",
  excerpt: "One-line summary shown on the work grid card.",
  summary: "Introductory paragraph inside the case study modal.",
  challenge: "What problem needed solving?",
  approach: "How did your team solve it?",
  deliverables: ["Design System", "Frontend Build"],
  outcomes: [
    { value: "99/100", label: "Performance score" },
    { value: "2.4×", label: "Conversion lift" },
    { value: "0.6s", label: "First paint" },
  ],
}
```

If you introduce a new `category` slug, add a matching `.filter-tab` button inside `#work` in `index.html`.

## 3. Swap Photography

1. Replace the JPEGs inside `assets/images/` (or add new files).
2. Recommended sizes:
   - Hero image: `16:9` aspect ratio, `1400–1600px` wide (~120–180 KB)
   - Case study images: `4:3` aspect ratio, `1100–1200px` wide (~110–150 KB)
3. Update `alt` text and `width`/`height` attributes if aspect ratios change.

## 4. Adjust Color Palette & Typography

All visual tokens live in [`css/tokens.css`](../css/tokens.css):
- Light theme (*Paper*): `:root { ... }`
- Dark theme (*Obsidian*): `[data-theme="dark"] { ... }`
- Accent color: `--accent` and `--accent-hover`
- Fonts: `--font-display`, `--font-sans`, `--font-mono` (update the Google Fonts `<link>` in `index.html` and `404.html` if you swap families)

## 5. Wire Up a Real Contact Form Backend

By default, the inquiry form uses client-side validation and offers a prefilled `mailto:` draft using `STUDIO_EMAIL` in [`js/app.js`](../js/app.js).

To receive submissions directly without writing a backend:
1. Create a form endpoint with a static-form provider (e.g., Formspree, Web3Forms, or Basin).
2. Replace the mock submit handler in `initInquiryForm()` inside `js/app.js` with a `fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })`.
3. Update the privacy note beneath the submit button so visitors know their submission is sent to your form provider.
