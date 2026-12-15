# ImageWidget.Docs - Agent Configuration

Inherits all behavior from `/AGENTS.md` at the monorepo root. Local rules extend or override the root file for this repository.

## Project context

This repository is the documentation site of Image Widget (`repos/image-widget`), built with Astro and Starlight. The site infrastructure was replicated from `repos/ModSift.Docs`; the content, landing page and links are Image Widget's own. See `README.md` for the layout and commands.

## Rules

- All outbound product links (repository, releases, issues, Google Play) live in `site.config.mjs`. Pages import them; do not write the addresses in pages.
- The Google Play listing is not published yet (`PLAY_STORE_LIVE = false`); until it is, the pages link to the internal test (`PLAY_INTERNAL_TEST_URL`). Do not describe the app as available on Google Play until it is, and flip the flag only when the listing is live.
- Product facts come from `repos/image-widget` (`README.md`, `PRODUCT.md`, `docs/play-store/`). Do not invent features.
- Chinese is the content baseline (root route); add the matching `en-US` page under `src/content/docs/en-US/`.
- The production domain `imagewidget.hagicode.com` is planned, not deployed. No deployment workflow exists yet; the `Dockerfile` serves the built site with nginx for a Local Coolify deployment.
- Never commit a registry mirror URL (`pnpm run check:registry`).

## Git workflow

`local-hub-source`: `origin` is the NAS hub, `github` is the public host. Commit on `main` and run `git push origin main`. The `sync-main` workflow relays `main` to GitHub. Do not push to the `github` remote and do not force-push.
