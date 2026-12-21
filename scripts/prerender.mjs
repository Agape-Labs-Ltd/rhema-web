// Build step 3 of 3 (see "build" in package.json). Turns the client build in
// dist/ into static HTML per public page, so search engines and AI crawlers
// that don't run JavaScript still read the content, titles and structured data.
//
//   dist/index.html            home, pre-rendered + JSON-LD
//   dist/privacy.html, terms.html   GitHub Pages serves /privacy and /terms from these with a 200
//   dist/get/index.html        empty shell (phones redirect in JS), noindex
//   dist/k.html, k/index.html  empty shell for keepsake links (/k?<code>), served with a 200, noindex
//   dist/k/<slug>.html         per-plan keepsake shell (/k/<slug>?<code>): the plan's title and art in the preview
//   dist/404.html              empty shell for unknown paths and old /k/<code> keepsake links, noindex
//   dist/sitemap.xml
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, PAGES, NOT_FOUND, KEEPSAKE, KEEPSAKE_PREVIEW, KEEPSAKE_PLANS, coverFor, canonicalUrl, homeStructuredData, SITE_URL } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

const template = await readFile(path.join(dist, "index.html"), "utf8");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function setAttr(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: index.html is missing ${pattern}`);
  return html.replace(pattern, (_, before, _old, after) => `${before}${esc(value)}${after}`);
}

// `preview` overrides the link-preview (Open Graph / Twitter) title and description.
function page(meta, body, extraHead = "", preview = meta) {
  let html = template;
  const url = canonicalUrl(meta);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`);
  html = setAttr(html, /(<meta name="description" content=")([^"]*)(")/, meta.description);
  html = setAttr(html, /(<meta property="og:title" content=")([^"]*)(")/, preview.title);
  html = setAttr(html, /(<meta property="og:description" content=")([^"]*)(")/, preview.description);
  html = setAttr(html, /(<meta property="og:url" content=")([^"]*)(")/, url);
  html = setAttr(html, /(<meta name="twitter:title" content=")([^"]*)(")/, preview.title);
  html = setAttr(html, /(<meta name="twitter:description" content=")([^"]*)(")/, preview.description);
  if (preview.image) {
    html = setAttr(html, /(<meta property="og:image" content=")([^"]*)(")/, preview.image.url);
    html = setAttr(html, /(<meta name="twitter:image" content=")([^"]*)(")/, preview.image.url);
    html = setAttr(html, /(<meta property="og:image:height" content=")([^"]*)(")/, String(preview.image.height));
    html = setAttr(html, /(<meta property="og:image:alt" content=")([^"]*)(")/, preview.image.alt);
    html = setAttr(html, /(<meta name="twitter:image:alt" content=")([^"]*)(")/, preview.image.alt);
  }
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

// Keepsake links: /k?<code> is served from k.html with a 200, so link-preview
// crawlers (WhatsApp, iMessage, Facebook) accept it. Old /k/<code> links still
// arrive on the 404 shell, so its preview tags describe a keepsake too.
await out("k.html", page(KEEPSAKE, "", "", KEEPSAKE_PREVIEW));
// The same shell at k/index.html, in case /k is answered as the k/ folder.
await out("k/index.html", page(KEEPSAKE, "", "", KEEPSAKE_PREVIEW));
// One page per plan: the app shares /k/<slug>?<code>, so the preview shows
// that plan's title and its cover art.
for (const plan of KEEPSAKE_PLANS) {
  const cover = coverFor(plan.slug);
  await out(
    `k/${plan.slug}.html`,
    page({ ...KEEPSAKE, path: `/k/${plan.slug}` }, "", "", {
      title: `A keepsake: ${plan.title}`,
      description: `${plan.title}, hidden in the heart. A Bible memory plan finished in Rhema, the app for memorising and meditating on God's Word.`,
      image: cover
        ? { url: `${SITE_URL}${cover.src}`, height: 675, alt: `The ${plan.title} keepsake card art` }
        : undefined,
    }),
  );
}
await out("404.html", page(NOT_FOUND, "", "", KEEPSAKE_PREVIEW));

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
