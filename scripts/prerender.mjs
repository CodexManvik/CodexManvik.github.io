// Injects server-rendered HTML into dist/ per route, so search engines and AI crawlers
// (GPTBot, ClaudeBot, PerplexityBot don't run JS) read real content, not an empty #root.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { loadServices, render, servicesMeta } from '../dist-ssr/entry-server.js';

const SITE = 'https://codexmanvik.github.io';
const template = readFileSync('dist/index.html', 'utf8');
const manifest = JSON.parse(readFileSync('dist/.vite/manifest.json', 'utf8'));
await loadServices();

const routes = [
  { url: '/', out: 'dist/index.html' },
  {
    url: '/services/',
    out: 'dist/services/index.html',
    ...servicesMeta,
    type: 'website',
    chunk: 'src/pages/ServicesPage.tsx',
  },
  {
    url: '/certifications/',
    out: 'dist/certifications/index.html',
    title: 'Certifications — Manvik Talwar, AI/ML Engineer',
    description: 'Generative AI, LLM, Azure AI, Google Cloud, deep learning and machine learning certifications earned by Manvik Talwar, AI/ML engineer.',
  },
];

const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Replacements are functions on purpose: in a replacement string, "$150" would be read as group 1 followed by "50".
function page({ url, title, description, type, jsonLd, chunk }) {
  let html = template.replace('<!--app-->', () => render(url));
  if (title) {
    const t = attr(title);
    html = html
      .replace(/<title>[^<]*<\/title>/, () => `<title>${t}</title>`)
      .replace(/(property="og:title" content=")[^"]*/, (_, a) => a + t)
      .replace(/(name="twitter:title" content=")[^"]*/, (_, a) => a + t);
  }
  if (description) {
    html = html.replace(/((?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*/g, (_, a) => a + attr(description));
  }
  if (type) {
    html = html.replace(/(property="og:type" content=")[^"]*/, (_, a) => a + type).replace(/\s*<meta property="profile:[^>]*>/g, '');
  }
  // Link the page's own files in the HTML, so its styles are there for the first paint.
  const head = [];
  if (chunk) {
    const entry = manifest[chunk];
    if (!entry) throw new Error(`${chunk} is missing from the Vite manifest`);
    for (const css of entry.css ?? []) head.push(`<link rel="stylesheet" crossorigin href="/${css}">`);
    head.push(`<link rel="modulepreload" crossorigin href="/${entry.file}">`);
  }
  if (jsonLd) head.push(`<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`);
  if (head.length) html = html.replace('</head>', () => `  ${head.join('\n    ')}\n  </head>`);
  return html
    .replace(/(rel="canonical" href=")[^"]*/, (_, a) => a + SITE + url)
    .replace(/(property="og:url" content=")[^"]*/, (_, a) => a + SITE + url);
}

for (const r of routes) {
  mkdirSync(r.out.replace(/\/[^/]+$/, ''), { recursive: true });
  writeFileSync(r.out, page(r));
}
// GitHub Pages serves 404.html for unknown paths; the SPA takes over from there.
writeFileSync('dist/404.html', template.replace('<head>', '<head>\n    <meta name="robots" content="noindex" />'));
rmSync('dist-ssr', { recursive: true, force: true });
rmSync('dist/.vite', { recursive: true, force: true });
console.log(`prerendered ${routes.length} routes`);
