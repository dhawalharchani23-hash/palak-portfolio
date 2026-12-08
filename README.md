# Palak Yadav — Transportation Design Portfolio '26

React + TypeScript + Tailwind CSS v4 + Framer Motion (Vite).
All artwork and text come from the original 32-page portfolio PDF.

## Run locally
    npm install
    npm run dev

## Deploy to Vercel
Option A (CLI):
    npm i -g vercel
    vercel --prod

Option B (dashboard): push this folder to a GitHub repo, then import it at https://vercel.com/new.
Vercel detects Vite automatically; `vercel.json` already contains the SPA rewrite and caching headers.

## Where things live
- `src/data/portfolio.ts` — projects, chapters (PDF page ranges), biography, contact details
- `public/pages/` — all 32 original pages (1920px and 960px WebP)
- `public/crops/` — hero, cover and profile crops taken from the original pages

Page map: 1 title · 2 about · 3–12 ÉMORA · 13–21 Mahindra Crossover Sedan · 22–31 Viraasat · 32 sign-off
