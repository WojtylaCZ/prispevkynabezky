import fs from "fs";
import path from "path";

require.extensions[".png"] = function () {};
import { data } from "../assets/data/data-new";

/* eslint-disable @typescript-eslint/no-require-imports */
const { run } = require("react-snap");
const { homepage, reactSnap } = require("../../package.json");
/* eslint-enable */

const buildDir = path.join(process.cwd(), "build");

const trailparkPaths = data
  .flatMap((district) => district.trailparks)
  .map((trailpark) => `/oblast/${trailpark.slug}`);

const pagePaths = ["", "/jak-prispet", "/o-webu", ...trailparkPaths];

// The trailing slash matches links on the site, otherwise react-snap crawls every page twice.
const includePaths = [
  ...pagePaths.flatMap((p) => [`${p}/`, `/en${p}/`]),
  // Nothing links to these old addresses any more, but they still have to work.
  "/cs/",
  "/cs/jak-prispet/",
  "/cs/o-webu/",
];

// Default (Czech) pages have no locale prefix, /cs/... are only duplicates of them.
const sitemapPaths = pagePaths.flatMap((p) => [p, `/en${p}`]);

const writeSitemap = () => {
  const urls = sitemapPaths.map((p) => `  <url><loc>${homepage}${p}/</loc></url>`);
  fs.writeFileSync(
    path.join(buildDir, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join(
      "\n"
    )}\n</urlset>\n`
  );
};

const checkPages = () => {
  const missing = sitemapPaths.filter((p) => {
    const file = path.join(buildDir, p, "index.html");
    return (
      !fs.existsSync(file) || !fs.readFileSync(file, "utf8").includes(`href="${homepage}${p}/"`)
    );
  });
  if (missing.length) {
    throw new Error(`Pages not pre-rendered correctly: ${missing.join(", ")}`);
  }
};

run({
  publicPath: "/",
  fixWebpackChunksIssue: false,
  ...reactSnap,
  include: includePaths,
})
  .then(() => {
    checkPages();
    writeSitemap();
    // react-snap overwrites 404.html with the rendered homepage. Use the empty app shell instead,
    // so the app renders any URL without a static file (e.g. /cs/oblast/...) from scratch.
    fs.copyFileSync(path.join(buildDir, "200.html"), path.join(buildDir, "404.html"));
    console.log(`Pre-rendered ${sitemapPaths.length} pages, sitemap.xml written.`);
  })
  .catch((error: unknown) => {
    console.error(error || "react-snap failed, see the log above.");
    process.exit(1);
  });
