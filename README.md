# ImageWidget.Docs

Documentation site for [Image Widget](https://github.com/HagiCode-org/image-widget), the Android home-screen widget that shows a few hand-picked images and switches between them with one tap.

Built with Astro and Starlight, with the shared HagiLight theme. Two locales: `zh-CN` (root route, content baseline) and `en-US` (under `/en-US/`).

## Layout

| Path | Content |
| --- | --- |
| `src/pages/` | Landing pages (`index.astro`, `en-US/index.astro`) |
| `src/components/Landing.astro` | Landing page, copy for both locales |
| `src/content/docs/` | Docs and blog: `zh-CN` at the root, `en-US` under `en-US/` |
| `src/i18n/locales/` | UI strings (YAML); `src/i18n/generated/docs-locale-resources.mjs` is generated from them by `pnpm run i18n:generate` and committed, do not edit it by hand |
| `site.config.mjs` | Site domain, repository links and the Google Play link |

## Commands

```bash
pnpm install
pnpm run dev          # http://localhost:31275
pnpm run build        # static site in dist/
pnpm run build:ci     # build plus the blog and analytics checks
pnpm run i18n:check   # locale audit
```

## Deployment

The site is served at `https://imagewidget.hagicode.com`. A push to `main` runs `.github/workflows/docs-deploy-gh-pages.yml`, which publishes the built `dist/` to the `gh-pages` branch; the Cloudflare Worker `imagewidget-docs` deploys that branch through Workers Builds.

## Google Play link

`site.config.mjs` holds `PLAY_STORE_URL` (built from the package id `org.hagicode.imagewidget`) and `PLAY_STORE_LIVE`. While `PLAY_STORE_LIVE` is `false`, the pages link to the Google Play internal test (`PLAY_INTERNAL_TEST_URL`) instead. Set it to `true` when the listing is published; no page needs to change.

## License

Apache-2.0, see `LICENSE` and `NOTICE`.
