# ImageWidget.Docs - Agent Configuration

Inherits all behavior from `/AGENTS.md` at the monorepo root. Local rules extend or override the root file for this repository.

## Project context

This repository is the documentation site of Image Widget (`repos/image-widget`), built with Astro and Starlight. The site infrastructure was replicated from `repos/ModSift.Docs`; the content, landing page and links are Image Widget's own. See `README.md` for the layout and commands.

## Commands

```bash
pnpm install
pnpm run dev              # http://localhost:31275
pnpm run build            # static site in dist/
pnpm run build:ci         # build plus the blog and analytics checks (CI gate)
pnpm run typecheck
pnpm run i18n:check       # locale audit, doctor and generated-resource check
pnpm run check:registry   # registry neutrality (also run in CI)
pnpm run test:sidebar && pnpm run test:warm-deployment-domains   # unit tests run in CI
```

## Rules

- All outbound product links (repository, releases, issues, Google Play) live in `site.config.mjs`. Pages import them; do not write the addresses in pages.
- The Google Play listing is not published yet (`PLAY_STORE_LIVE = false`); until it is, the pages link to the internal test (`PLAY_INTERNAL_TEST_URL`). Do not describe the app as available on Google Play until it is, and flip the flag only when the listing is live.
- Product facts come from `repos/image-widget` (`README.md`, `PRODUCT.md`, `docs/play-store/`). Do not invent features.
- Chinese is the content baseline (root route); add the matching `en-US` page under `src/content/docs/en-US/`.
- Colours come from the `@hagicode/ui` tokens. The brand colour is set in `src/styles/brand-tokens.css`, which both `src/styles/home.css` (landing page) and `src/styles/starlight-override.css` (Forest theme) import. Dark tokens apply under the `.dark` class, set by the script in `src/scripts/theme-mode.mjs`; `astro.config.mjs` and `Landing.astro` both inject it.
- The production domain is `imagewidget.hagicode.com` (`SITE_URL`), see Deployment below. Local Coolify is not used for this site; the `Dockerfile` and `.dockerignore` are the replication source's static-site image and may be removed.
- Never commit a registry mirror URL (`pnpm run check:registry`).

## Git workflow

`local-hub-source`: `origin` is the NAS hub, `github` is the public host. Commit on `main` and run `git push origin main`. The `sync-main` workflow relays `main` to GitHub. Do not push to the `github` remote and do not force-push.

## Deployment

- `.github/workflows/docs-deploy-gh-pages.yml`: on push to `main` (and manually) it runs the gates, builds, and publishes `dist/` plus `.github/gh-pages/wrangler.jsonc` to the `gh-pages` branch (orphan, force), then warms the Worker's workers.dev address and the site domain with `scripts/warm-deployment-domains.mjs`. It never calls Cloudflare itself.
- Cloudflare (done 2026-12-15): Worker `imagewidget-docs` is connected to this repository with Workers Builds (branch `gh-pages`, deploy command `npx wrangler deploy`, same build token and settings as `modsift-docs`). The custom domain `imagewidget.hagicode.com` is attached to the Worker (created with `cf deploy` and a `domains` entry, not through `wrangler.jsonc`). workers.dev stays enabled because the workflow warms it; Preview URLs are off.
- `.gitea/workflows/sync-main.yml` relays NAS `main` to GitHub `main`, fast-forward only.
