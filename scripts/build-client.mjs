// npm run build:client -- dental
// Builds one site on its own into dist-client/<site>/, ready to upload to the client's hosting. Works from any folder on any domain.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { build, createServer } from 'vite';
import { demoPage } from './demo-page.mjs';

const id = process.argv[2];
const vite = await createServer({ configFile: false, plugins: [react()], appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false }, logLevel: 'error' });
let page;
let problem = '';
try {
  const { demoSites } = await vite.ssrLoadModule('/src/entry-server.tsx');
  page = demoSites.find((d) => d.site.id === id);
  if (!page) problem = `Choose a site: ${demoSites.map((d) => d.site.id).join(', ')}. For example: npm run build:client -- dental`;
  // Without this, visitors would see "booked" and the business would never hear about it.
  else if (!page.site.demo && !/^https:\/\//.test(page.site.endpoint)) problem = `"demo" is false but "endpoint" is not an https address, so bookings would go nowhere. See docs/TEMPLATES.md.`;
  else page = { ...page, html: ((h) => () => h)(page.html()) };
} finally {
  await vite.close();
}
if (problem) {
  console.error(problem);
  process.exit(1);
}

process.env.NODE_ENV = 'production'; // The dev server above switched this, which would ship React's slow development build.
const outDir = resolve('dist-client', id);
await build({ configFile: false, root: `demos/${id}`, base: './', publicDir: resolve(`public/demos/${id}`), plugins: [react()], build: { outDir, emptyOutDir: true }, logLevel: 'warn' });
const file = resolve(outDir, 'index.html');
writeFileSync(file, demoPage(readFileSync(file, 'utf8'), page, readdirSync(resolve(outDir, 'assets')).map((f) => `assets/${f}`), './'));
console.log(`Built ${page.site.name} into dist-client/${id}/${page.site.demo ? '. It is still marked as a demo: set "demo" to false in its config.ts for a real client.' : ''}`);
