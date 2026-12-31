// Injects server-rendered HTML into dist/ per route, so search engines and AI crawlers
// (GPTBot, ClaudeBot, PerplexityBot don't run JS) read real content, not an empty #root.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { costMeta, demoSites, developerMeta, indiaMeta, loadPages, ragMeta, render, servicesMeta } from '../dist-ssr/entry-server.js';
import { demoPage } from './demo-page.mjs';

const SITE = 'https://codexmanvik.github.io';
const template = readFileSync('dist/index.html', 'utf8');
const manifest = JSON.parse(readFileSync('dist/.vite/manifest.json', 'utf8'));
await loadPages();

// Tells search engines that these two are the same offer for different countries.
const regions = `<link rel="alternate" hreflang="en-IN" href="${SITE}/services/india/"><link rel="alternate" hreflang="x-default" href="${SITE}/services/">`;

const routes = [
  { url: '/', out: 'dist/index.html' },
  {
    url: '/services/',
    out: 'dist/services/index.html',
    ...servicesMeta,
    type: 'website',
    first: `<script>${readFileSync('scripts/region.js', 'utf8').replace(/^\s*\/\/.*\n/gm, '').replace(/\s+\/\/ .*$/gm, '').replace(/\n\s*/g, ' ').trim()}</script>`,
    head: regions,
    chunk: 'src/pages/ServicesPage.tsx',
  },
  {
    url: '/services/india/',
    out: 'dist/services/india/index.html',
    ...indiaMeta,
    type: 'website',
    head: regions,
    chunk: 'src/pages/IndiaPage.tsx',
  },
  ...[
    ['/services/india/ai-ml-developer/', developerMeta, 'DeveloperPage'],
    ['/services/india/ai-chatbot-cost/', costMeta, 'CostPage'],
    ['/services/rag-chatbot-developer/', ragMeta, 'RagPage'],
  ].map(([url, meta, file]) => ({ url, out: `dist${url}index.html`, ...meta, type: 'website', chunk: `src/pages/${file}.tsx` })),
  {
    url: '/certifications/',
    out: 'dist/certifications/index.html',
    title: 'Certifications — Manvik Talwar, AI/ML Engineer',
    description: 'Generative AI, LLM, Azure AI, Google Cloud, deep learning and machine learning certifications earned by Manvik Talwar, AI/ML engineer.',
  },
];

const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** A page's stylesheets, including those of the shared chunks it imports. The main entry is already in the template. */
function styles(key, seen = new Set()) {
  const entry = manifest[key];
  if (!entry || seen.has(key) || entry.isEntry) return [];
  seen.add(key);
  return [...new Set([...(entry.imports ?? []).flatMap((k) => styles(k, seen)), ...(entry.css ?? [])])];
}

// Replacements are functions on purpose: in a replacement string, "$150" would be read as group 1 followed by "50".
function page({ url, title, description, type, jsonLd, chunk, image, imageAlt, first, head: extra }) {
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
  if (image) {
    html = html
      .replace(/((?:property="og:image"|name="twitter:image") content=")[^"]*/g, (_, a) => a + image)
      .replace(/(property="og:image:alt" content=")[^"]*/, (_, a) => a + attr(imageAlt));
  }
  // Link the page's own files in the HTML, so its styles are there for the first paint.
  const head = extra ? [extra] : [];
  if (chunk) {
    const entry = manifest[chunk];
    if (!entry) throw new Error(`${chunk} is missing from the Vite manifest`);
    for (const css of styles(chunk)) head.push(`<link rel="stylesheet" crossorigin href="/${css}">`);
    head.push(`<link rel="modulepreload" crossorigin href="/${entry.file}">`);
  }
  if (jsonLd) head.push(`<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`);
  if (head.length) html = html.replace('</head>', () => `  ${head.join('\n    ')}\n  </head>`);
  if (first) html = html.replace('<meta charset="UTF-8" />', (m) => `${m}\n    ${first}`);
  return html
    .replace(/(rel="canonical" href=")[^"]*/, (_, a) => a + SITE + url)
    .replace(/(property="og:url" content=")[^"]*/, (_, a) => a + SITE + url);
}

const seen = new Set();
for (const r of routes) {
  mkdirSync(r.out.replace(/\/[^/]+$/, ''), { recursive: true });
  const html = page(r);
  // An address missing from App.tsx renders the home page, so two pages with one heading mean a broken route.
  const h1 = html.match(/<h1[\s\S]*?<\/h1>/)?.[0];
  if (!h1 || seen.has(h1)) throw new Error(`${r.url} has no heading of its own`);
  seen.add(h1);
  writeFileSync(r.out, html);
}
for (const d of demoSites) {
  const file = `dist/demos/${d.site.id}/index.html`;
  writeFileSync(file, demoPage(readFileSync(file, 'utf8'), d, manifest[`demos/${d.site.id}/index.html`].assets ?? [], '/'));
}
// GitHub Pages serves 404.html for unknown paths; the SPA takes over from there.
writeFileSync('dist/404.html', template.replace('<head>', '<head>\n    <meta name="robots" content="noindex" />'));
rmSync('dist-ssr', { recursive: true, force: true });
rmSync('dist/.vite', { recursive: true, force: true });
console.log(`prerendered ${routes.length} routes and ${demoSites.length} demo sites`);
