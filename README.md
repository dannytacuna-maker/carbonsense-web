# Carbon Sense

Next.js site for [Carbon Sense](https://carbonsense.net) — climate economics desk.

**Owner review (new site):** https://carbonsense-web-tau.vercel.app  
**Repository:** https://github.com/dannytacuna-maker/carbonsense-web  

`carbonsense.net` still serves the previous site until DNS is pointed at this Vercel project.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4
- Motion · Lenis · KaTeX
- Article HTML in `src/content/articles/`
- Expert/article metadata in `src/lib/content.ts`

## Local setup

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run build   # production build
npm run start   # serve the build
```

## Deploy (Vercel + GitHub)

This repo is meant to deploy from GitHub:

1. Import the repository in [Vercel](https://vercel.com/new) (or keep the existing `carbonsense-web` project linked).
2. Framework preset: **Next.js** (defaults are fine).
3. Push to `main` → production deploy.

Optional CLI (if the project is already linked):

```bash
npx vercel --prod
```

Point `carbonsense.net` DNS to the Vercel project when you are ready to go live on the custom domain.

## Content edits

| What | Where |
|------|--------|
| Site name, nav, experts, article list | `src/lib/content.ts` |
| Article body HTML | `src/content/articles/*.html` |
| Expert photos | `public/experts/` |
| Homepage reel and poster | `public/hero/carbon-sense-hero-*` |
| Climate card videos and posters | `public/indicators/` |
| Brand / favicons | `public/brand/` |
| Interactive Spain charts | `public/assets/` |
| Article hero images | `public/assets/article_imgs/` |

## Publish

1. Review the preview: https://carbonsense-web-tau.vercel.app
2. Keep this GitHub repo connected to the Vercel project `carbonsense-web`.
3. When ready, point `carbonsense.net` DNS at the Vercel project.
