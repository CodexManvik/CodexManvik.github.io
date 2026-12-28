// Fills one demo site's built index.html: its content, title, colours and font preloads. Used by prerender.mjs and build-client.mjs.
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Fonts the first screen needs. Fetching them early stops the headline from jumping when they arrive.
const FIRST = /(^|\/)(archivo|ysabeau|hanken|tiro|mukta-400)-(?!inr|deva)[^/]*\.woff2$/;

export function demoPage(html, { site, css, html: render }, files, base) {
  const { title, description, themeColor } = site.meta;
  let out = html
    .replace('<!--app-->', () => render())
    .replace(/<title>[^<]*<\/title>/, () => `<title>${attr(title)}</title>`)
    .replace(/(name="description" content=")[^"]*/, (_, a) => a + attr(description))
    .replace(/(name="theme-color" content=")[^"]*/, (_, a) => a + themeColor)
    .replace('<!--head-->', () => files.filter((f) => FIRST.test(f)).map((f) => `<link rel="preload" href="${base}${f}" as="font" type="font/woff2" crossorigin>`).join('') + `<style>${css}</style>`);
  // A real business wants to be found. A made-up one must not be.
  if (!site.demo) out = out.replace(/\s*<!-- Removed by the build[^>]*-->\s*<meta name="robots"[^>]*>/, '');
  if (!site.demo) {
    const { url } = site.meta;
    const og = [`<meta property="og:type" content="website" />`, `<meta property="og:title" content="${attr(title)}" />`, `<meta property="og:description" content="${attr(description)}" />`];
    if (url) og.push(`<meta property="og:url" content="${attr(url)}" />`, `<link rel="canonical" href="${attr(url)}" />`);
    out = out.replace('</head>', () => og.join('\n') + '\n</head>');
  }
  return out;
}
