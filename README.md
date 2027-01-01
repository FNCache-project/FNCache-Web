<div align="center">
  <img src="public/assets/fncache-logo-cutout.png" width="88" alt="FNCache logo">
  <h1>FNCache Web</h1>
</div>

<p align="center">
  <img src="https://img.shields.io/badge/Vite-8.4.6-646CFF?logo=vite&logoColor=white" alt="Vite 8.4.6">
  <img src="https://img.shields.io/badge/Cloudflare_Pages-ready-F38020?logo=cloudflare&logoColor=white" alt="Cloudflare Pages ready">
  <img src="https://img.shields.io/badge/site-English-3D6E91" alt="English static site">
</p>

---

## Introduction

FNCache Web is the English landing page for FNCache, an experimental eBPF node agent for Kubernetes

The page presents the project, supported environment, GitHub repository, and Helm package

## Quickstart

Run the site locally:

```bash
npm install
npm run dev
```

Create the production build:

```bash
npm run build
```

The build output is written to `dist/`

## Cloudflare Pages

- Build command: `npm run build`
- Build output directory: `dist`
- Node.js: `20.19+` or `22.12+`

The included `wrangler.jsonc` points Wrangler to the Pages build output

## Project links

- [FNCache repository](https://github.com/FNCache-project/FNCache)
- [Usage guide](https://github.com/FNCache-project/FNCache/blob/master/USAGE.md)
- [ONCache paper, USENIX NSDI 2025](https://www.usenix.org/conference/nsdi25/presentation/lin-shengkai)
