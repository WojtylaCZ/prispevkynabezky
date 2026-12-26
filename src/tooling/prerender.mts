import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";
import packageJson from "../../package.json" with { type: "json" };

// Runs after `vite build`: renders all pages to static HTML and writes sitemap.xml and 404.html.

const { homepage } = packageJson;
const buildDir = path.resolve("build");
const serverDir = path.resolve("node_modules/.prerender");

process.env.NODE_ENV = "production";
await build({
  logLevel: "warn",
  build: { ssr: "src/index.server.tsx", outDir: serverDir, copyPublicDir: false },
});

const { pagePaths, render }: typeof import("../index.server") = await import(
  pathToFileURL(path.join(serverDir, "index.server.mjs")).href
);

const template = fs.readFileSync(path.join(buildDir, "index.html"), "utf8");

// The empty app shell renders any URL without a static file (e.g. /cs/oblast/...) from scratch.
fs.writeFileSync(path.join(buildDir, "404.html"), template);

const replace = (html: string, pattern: RegExp | string, replacement: string) => {
  const result = html.replace(pattern, () => replacement);
  if (result === html) {
    throw new Error(`${pattern} not found in index.html`);
  }
  return result;
};

const renderPage = (pagePath: string) => {
  const rendered = render(pagePath);
  // React puts the tags which belong to <head> first.
  const [head] = rendered.match(/^(<title>[^<]*<\/title>|<(meta|link)\b[^>]*>)*/)!;

  let html = replace(template, /\s*<(title|meta|link)\s+data-default[^>]*>([^<]*<\/title>)?/g, "");
  html = replace(html, "</head>", `${head}</head>`);
  html = replace(html, '<div id="app">', `<div id="app">${rendered.slice(head.length)}`);
  return pagePath.startsWith("/en/") ? replace(html, '<html lang="cs">', '<html lang="en">') : html;
};

const checkPage = (pagePath: string, html: string) => {
  const canonical = homepage + pagePath.replace(/^\/cs\//, "/");
  const assets = html.match(/\/static\/[^"\s]+/g) ?? [];
  const locale = pagePath.startsWith("/en/") ? "en" : "cs";
  const isValid =
    html.includes(`<html lang="${locale}">`) &&
    html.split("<title>").length === 2 &&
    html.split("<h1").length === 2 &&
    html.split('rel="canonical"').length === 2 &&
    html.includes(`<link rel="canonical" href="${canonical}"/>`) &&
    assets.length > 0 &&
    assets.every((asset) => fs.existsSync(path.join(buildDir, asset)));
  if (!isValid) {
    throw new Error(`Page not pre-rendered correctly: ${pagePath}`);
  }
};

// Default (Czech) pages have no locale prefix.
const sitemapPaths = pagePaths.flatMap((pagePath) => [pagePath, `/en${pagePath}`]);
// Nothing links to these old addresses any more, but they still have to work.
const oldPaths = ["/cs/", "/cs/jak-prispet/", "/cs/o-webu/"];

for (const pagePath of [...sitemapPaths, ...oldPaths]) {
  const html = renderPage(pagePath);
  checkPage(pagePath, html);
  fs.mkdirSync(path.join(buildDir, pagePath), { recursive: true });
  fs.writeFileSync(path.join(buildDir, pagePath, "index.html"), html);
}

const urls = sitemapPaths.map((pagePath) => `  <url><loc>${homepage}${pagePath}</loc></url>`);
fs.writeFileSync(
  path.join(buildDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join(
    "\n"
  )}\n</urlset>\n`
);

console.log(`Pre-rendered ${sitemapPaths.length} pages, sitemap.xml written.`);
