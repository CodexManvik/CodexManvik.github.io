# India services page and deployment

## Change prices and text

Everything on `/services/india/` is in `src/data/india.ts`:

- `WHATSAPP` and `PHONE`: your number, in two formats.
- `SERVICES`: names, starting prices, working days, what is included and what is not.
- `CALC`: price per extra page, included pages, features with prices and days, and `spread`, which sets the top of the range (0.3 is 30% above the total).
- `BUSINESSES`: what the calculator fills in for each kind of business, and the line in the industries section.
- `DEMOS`, `WORK`, `FAQ`, `SEPARATE`: the rest.

The starting price on each demo is calculated from its preset, so it always matches the calculator. The four process and experience sections come from the international page (`src/data/services.ts` and `src/data/content.ts`).

## The three hiring pages

`/services/india/ai-ml-developer/`, `/services/rag-chatbot-developer/` and `/services/india/ai-chatbot-cost/` read their text from `src/data/hire.ts`. Their prices come from `india.ts` and `services.ts`. The chatbot calculator also uses `MODELS` (AI prices, checked 31 December 2026) and `RUPEES_PER_DOLLAR`: update both now and then, and the date in `src/pages/CostPage.tsx` with them.

To add another page: a page component, `hireRoutes.ts`, `App.tsx`, `main.tsx`, `seo.ts`, `entry-server.tsx`, `prerender.mjs` and `public/sitemap.xml`.

## Who sees which page

`scripts/region.js` runs first on `/services/`. If the visitor's device is set to Indian time, it opens `/services/india/` instead. This also covers every link to `/services/` from the portfolio. The India page has a link to the international one (`/services/?region=world`), and that choice is remembered until the visitor opens the India page again.

It reads the device's time zone, not its location. An Indian client travelling abroad with a phone on local time sees the international page, and a foreign visitor in India sees the India page. It runs only in the built site, so test it with `npm run preview`, not `npm run dev`.

## Preview

```
npm ci
npm test
npm run build
npm run preview
```

Then open `http://localhost:4173/services/india/` and `http://localhost:4173/demos/dental/`, `/gym/` and `/restaurant/`.

## Deploy

GitHub Pages deploys every push to `main` through `.github/workflows/deploy-pages.yml`. Nothing else needs setting up.

1. Confirm that `WHATSAPP` in `src/data/india.ts` is right by sending yourself a message from the page.
2. Run `npm test` and `npm run build`.
3. Commit and push to `main`.
4. When the workflow finishes, open the four pages, and refresh each one.
5. In Google Search Console, request indexing for `/services/india/`. The demos are marked `noindex` on purpose and are not in the sitemap.

## Update the demo pictures

The showcase uses screenshots in `public/services/india/`: `<demo>.webp` (1440 by 900) and `<demo>-s.webp` (800 by 500). The little films use `play-<demo>-d1` to `d3` (wide, 800 by 500) and `p1` to `p3` (phone, 400 by 866). Tap positions and the owner's messages are in `PLAY` in `src/data/india.ts`. The sharing picture is `og.png` (1200 by 630). Replace them when a demo changes noticeably.
