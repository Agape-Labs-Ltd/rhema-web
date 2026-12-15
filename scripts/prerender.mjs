// Build step 3 of 3 (see "build" in package.json). Turns the client build in
// dist/ into static HTML per public page, so search engines and AI crawlers
// that don't run JavaScript still read the content, titles and structured data.
//
//   dist/index.html            home, pre-rendered + JSON-LD
//   dist/quiz.html, privacy.html, terms.html   GitHub Pages serves /quiz etc. from these with a 200
//   dist/get/index.html        empty shell (phones redirect in JS), noindex
//   dist/404.html              empty shell for unknown paths, noindex
//   dist/sitemap.xml
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

// The Supabase client (quiz leaderboard) reads localStorage when imported.
// Always replace it: newer Node ships a half-working localStorage global.
const memory = new Map();
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: {
    getItem: (k) => memory.get(k) ?? null,
    setItem: (k, v) => memory.set(k, String(v)),
    removeItem: (k) => memory.delete(k),
    clear: () => memory.clear(),
    key: () => null,
    length: 0,
  },
});

const { render, PAGES, NOT_FOUND, canonicalUrl, homeStructuredData, SITE_URL } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

const template = await readFile(path.join(dist, "index.html"), "utf8");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function setAttr(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: index.html is missing ${pattern}`);
  return html.replace(pattern, (_, before, _old, after) => `${before}${esc(value)}${after}`);
}

function page(meta, body, extraHead = "") {
  let html = template;
  const url = canonicalUrl(meta);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`);
  html = setAttr(html, /(<meta name="description" content=")([^"]*)(")/, meta.description);
  html = setAttr(html, /(<meta property="og:title" content=")([^"]*)(")/, meta.title);
  html = setAttr(html, /(<meta property="og:description" content=")([^"]*)(")/, meta.description);
  html = setAttr(html, /(<meta property="og:url" content=")([^"]*)(")/, url);
  html = setAttr(html, /(<meta name="twitter:title" content=")([^"]*)(")/, meta.title);
  html = setAttr(html, /(<link rel="canonical" href=")([^"]*)(")/, url);
  // A noindex page with no canonical of its own (the 404) points nowhere.
  if (meta.noindex && !meta.canonical) html = html.replace(/\n\s*<link rel="canonical"[^>]*>/, "");
  const robots = meta.noindex ? `\n    <meta name="robots" content="noindex, follow" />` : "";
  html = html.replace("</head>", `${robots}${extraHead}\n  </head>`);
  return html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

const written = [];
async function out(file, html) {
  const target = path.join(dist, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, html);
  written.push(file);
}

for (const meta of PAGES) {
  if (meta.path === "/get") {
    await out("get/index.html", page(meta, ""));
    continue;
  }
  const body = render(meta.path);
  if (!body.includes("<h1") && !body.includes("<h2")) {
    throw new Error(`prerender: ${meta.path} rendered without a heading, check the route`);
  }
  const jsonLd =
    meta.path === "/"
      ? `\n    <script type="application/ld+json">${JSON.stringify(homeStructuredData()).replace(/</g, "\\u003c")}</script>`
      : "";
  await out(meta.path === "/" ? "index.html" : `${meta.path.slice(1)}.html`, page(meta, body, jsonLd));
}

await out("404.html", page(NOT_FOUND, ""));

const today = new Date().toISOString().slice(0, 10);
const urls = PAGES.filter((p) => !p.noindex)
  .map((p) => `  <url><loc>${SITE_URL}${p.path === "/" ? "/" : p.path}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n");
await out(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

await rm(ssrDir, { recursive: true, force: true });
console.log(`prerender: wrote ${written.join(", ")}`);
