# Deployment Guide

Meridian Studio is deployed publicly on **GitHub Pages** directly from the `main` branch (`/`) with HTTPS enforced—no build step required.

## Live URL

- **Production:** `https://4kawaiininja.github.io/meridian-studio/`
- **Active Source:** `main` branch, root directory (`/`) with `.nojekyll`
- **Optional Workflow:** [`.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml)

## How Deployment Works

1. Any push to `main` automatically triggers GitHub Pages to publish the committed static files verbatim to GitHub's global CDN.
2. The `.nojekyll` file at the repository root skips Jekyll processing so all folders and assets are served as-is.
3. Optional GitHub Actions workflows (`.github/workflows/ci.yml` and `.github/workflows/deploy-pages.yml`) are included if you prefer Actions-based CI/CD once GitHub Actions is enabled on your account.

## Deploying From a Fork

If you fork this repository under your own account:

1. Open **Settings → Pages** in your forked repository.
2. Under **Build and deployment → Source**, choose **Deploy from a branch** → `main` / `/ (root)` (or **GitHub Actions** if Actions is active on your account).
3. Update canonical/OG/sitemap URLs to `https://<your-username>.github.io/<repo-name>/`.
4. Push to `main`.

## Connecting a Custom Domain

1. In your repository, go to **Settings → Pages → Custom domain** and enter your domain (e.g., `studio.yourdomain.com`).
2. Add the DNS records recommended by GitHub:
   - For a subdomain (`www` or `studio`): a `CNAME` record pointing to `<your-username>.github.io`.
   - For an apex domain (`yourdomain.com`): `A` records pointing to GitHub Pages IP addresses.
3. Enable **Enforce HTTPS** once DNS propagation completes.
4. Update `canonical`, `og:url`, `robots.txt`, and `sitemap.xml` to match your custom domain.

## Troubleshooting

- **404 right after first push:** Wait 30–90 seconds for CDN propagation, then verify the latest run under **Actions → Deploy to GitHub Pages** succeeded.
- **Old assets showing after update:** Hard-refresh (`Ctrl/Cmd + Shift + R`) or check that the latest commit triggered a deployment.
- **Broken images on subpath:** Confirm all local paths are relative (`assets/images/...`), not root-absolute (`/assets/images/...`).
