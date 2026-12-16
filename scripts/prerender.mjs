// Pré-rendu statique : génère dist/index.html (FR) et dist/en/index.html (EN)
// avec le HTML complet de la page et les balises <head> propres à chaque langue,
// puis dist/sitemap.xml. Lancé par `npm run build` après les builds client et SSR.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

const { getSitemapImages, render, renderHead, LANG_PATH, SITE } = await import(
  pathToFileURL(join(ssrDir, "entry-server.js")).href
);

const escXml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const template = readFileSync(join(dist, "index.html"), "utf8");
const SEO_BLOCK = /<!--seo:start[\s\S]*?<!--seo:end-->/;
if (!SEO_BLOCK.test(template) || !template.includes("<!--app-->")) {
  throw new Error("index.html : marqueurs <!--seo:start-->/<!--seo:end--> ou <!--app--> introuvables");
}

for (const lang of ["fr", "en"]) {
  const html = template
    .replace('<html lang="fr"', `<html lang="${lang}"`)
    .replace(SEO_BLOCK, renderHead(lang))
    .replace("<!--app-->", render(lang));
  const out = join(dist, LANG_PATH[lang], "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log(`prerender: ${LANG_PATH[lang]} → ${out.replace(root + "/", "")} (${(html.length / 1024).toFixed(1)} Ko)`);
}

const today = new Date().toISOString().slice(0, 10);
const alternates = Object.entries(LANG_PATH)
  .map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${p}" />`)
  .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${LANG_PATH.fr}" />`)
  .join("\n");
const urls = Object.entries(LANG_PATH)
  .map(([lang, p]) => {
    const images = getSitemapImages(lang)
      .map(
        (img) =>
          `    <image:image>\n      <image:loc>${escXml(img.loc)}</image:loc>\n      <image:title>${escXml(img.title)}</image:title>\n    </image:image>`
      )
      .join("\n");
    return `  <url>\n    <loc>${SITE}${p}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n${images}\n  </url>`;
  })
  .join("\n");
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`
);
console.log("prerender: dist/sitemap.xml");

rmSync(ssrDir, { recursive: true, force: true });
