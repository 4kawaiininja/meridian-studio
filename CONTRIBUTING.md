# Contributing to Meridian Studio

Thank you for your interest in improving Meridian Studio! Because this project is a zero-dependency static site, contributing is straightforward.

## Development Workflow

1. **Fork and clone** the repository:
   ```bash
   git clone https://github.com/<your-username>/meridian-studio.git
   cd meridian-studio
   ```
2. **Create a feature branch** from `main`:
   ```bash
   git checkout -b feat/short-description
   ```
3. **Preview locally** using any static HTTP server:
   ```bash
   python3 -m http.server 8080
   ```
4. **Make focused changes** following the conventions below.
5. **Open a pull request** against `main` using the PR template.

## Conventions

### Code & Content
- Keep runtime dependencies at **zero** unless there is a compelling, discussed reason.
- Use CSS custom properties from [`css/tokens.css`](css/tokens.css) instead of hardcoding colors, font families, or spacing values.
- Update content items (case studies, capabilities, testimonials) inside [`js/data.js`](js/data.js) rather than duplicating markup.
- Use relative paths (`assets/...`, `css/...`, `js/...`) so the site works cleanly both on `localhost` and under GitHub Pages subpaths.

### Images
- Optimize new images as progressive JPEGs or WebP before committing.
- Include explicit `width`, `height`, and descriptive `alt` text on every image.

### Accessibility Checklist
Before submitting a PR, verify:
- Both **Paper (light)** and **Obsidian (dark)** themes maintain readable contrast.
- All interactive elements are reachable and operable by keyboard (`Tab`, `Enter`, `Space`, `Escape`, arrow keys where applicable).
- Focus indicators remain clearly visible.
- Animations respect `@media (prefers-reduced-motion: reduce)`.
- Only a single `<h1>` exists per HTML page.

### Commit Messages
Use concise, imperative, conventional commit prefixes where practical:
- `feat:` — new section, capability, or interaction
- `fix:` — bug fix or accessibility correction
- `docs:` — README or `docs/` updates
- `style:` — visual or CSS token polish
- `chore:` — CI workflows or asset optimization

## Reporting Issues

Use the GitHub Issue templates for [bug reports](.github/ISSUE_TEMPLATE/bug_report.md) or [feature requests](.github/ISSUE_TEMPLATE/feature_request.md).
