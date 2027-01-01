# FNCache Web

Static English brand site for FNCache, built with Vite and vanilla HTML, CSS, and JavaScript. Typography uses the self-hosted Clarity City variable font (OFL-1.1), and icons use the framework-free Lucide package.

## Local development

```bash
npm install
npm run dev
```

Create the production assets with:

```bash
npm run build
```

The generated site is in `dist/`.

## Cloudflare Pages

Connect this repository to Cloudflare Pages with:

- Build command: `npm run build`
- Build output directory: `dist`
- Node.js: `20.19+` or `22.12+`

`wrangler.jsonc` declares the Pages output directory for Wrangler-based deployments. To deploy from the CLI after building, run `npx wrangler pages deploy dist`.

## Product facts and links

Product scope, release number, Helm command, and compatibility notes are based on the [FNCache main repository](https://github.com/FNCache-project/FNCache) and its [usage guide](https://github.com/FNCache-project/FNCache/blob/master/USAGE.md). The logo asset is from the official FNCache README artwork.

The hero card uses a 1024 × 900 screenshot captured from the public FNCache GitHub repository on 2026-12-31. The image is stored at `public/assets/fncache-github-homepage.png`.
