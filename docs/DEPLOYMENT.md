# Deployment Guide

Meridian Studio deploys automatically to **GitHub Pages** via GitHub Actions—no manual builds or extra branches required.

## Live URL

- **Production:** `https://4kawaiininja.github.io/meridian-studio/`
- **Workflow:** [`.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml)

## How Automated Deployment Works

1. Any push to `main` (or manual run via **Actions → Deploy to GitHub Pages → Run workflow**) starts the workflow.
2. GitHub checks out the repository, configures Pages metadata, and uploads the static files as a Pages artifact.
3. `actions/deploy-pages` publishes the artifact to GitHub's global CDN with automatic HTTPS.

The `.nojekyll` file at the repository root ensures GitHub Pages serves all folders and assets verbatim without Jekyll preprocessing.

## Deploying From a Fork

If you fork this repository under your own account:

1. Open **Settings → Pages** in your forked repository.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Update canonical/OG/sitemap URLs to `https://<your-username>.github.io/<repo-name>/`.
4. Push to `main` (or trigger **Actions → Deploy to GitHub Pages → Run workflow**).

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
