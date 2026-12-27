# Manvik Talwar, portfolio

Vite, React and TypeScript, prerendered to static HTML.

```
npm ci
npm run dev
npm run build   # outputs dist/
```

All copy is in `src/data/content.ts`. Pushes to `main` deploy to GitHub Pages.

## Services page

Copy, prices, timelines and FAQ for `/services/` are in `src/data/services.ts`. The same file has two optional settings at the top:

- `calendlyUrl`: your Calendly event link. While it is empty, visitors pick a time and the page writes an email to you.
- `formEndpoint`: a form service URL that accepts JSON, such as Formspree. While it is empty, the form writes an email to you.

The demos run in the browser and need no API keys. Their logic is in `src/demos/`; `npm test` checks it.
