// Prerenders every route into its own HTML file, then writes the share images, the CV PDF, and sitemap.xml.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle in dist-ssr/).
//   /               -> dist/index.html
//   /projects/<id>/ -> dist/projects/<id>/index.html
//   /404/           -> dist/404.html (GitHub Pages serves it for unknown URLs)
//   a project's first screenshot -> dist/projects/<id>/og.jpg (its og:image)
import { execFileSync } from "node:child_process";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const appPlaceholder = "<!--app-html-->";
const metaBlock = /<!--page-meta-->[\s\S]*?<!--\/page-meta-->/;

const { render, renderCv, siteUrl, prerenderPaths, pageHeadHtml, shareImages, shareImageSize } = await import(
  `${root}dist-ssr/entry-server.js`
);
const template = await readFile(`${root}dist/index.html`, "utf8");

if (!template.includes(appPlaceholder)) {
  throw new Error(`${appPlaceholder} is missing from dist/index.html`);
}
if (!metaBlock.test(template)) {
  throw new Error("The <!--page-meta--> block is missing from dist/index.html");
}

function outputFile(path) {
  if (path === "/404/") return `${root}dist/404.html`;
  return `${root}dist${path}${path.endsWith("/") ? "" : "/"}index.html`;
}

const paths = prerenderPaths();
let totalKb = 0;
for (const path of paths) {
  const appHtml = await render(path);
  if (!appHtml.includes("<h1")) {
    throw new Error(`Prerendered HTML for ${path} has no <h1>; refusing to ship an empty page.`);
  }
  const html = template
    .replace(metaBlock, () => pageHeadHtml(path))
    .replace(appPlaceholder, () => appHtml);
  const file = outputFile(path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  totalKb += appHtml.length / 1024;
}

// Crop from the top: the app header and the first screen read best at thumbnail size.
const images = shareImages();
for (const image of images) {
  const file = `${root}dist${image.path}`;
  await mkdir(dirname(file), { recursive: true });
  await sharp(`${root}public/${image.source}`)
    .resize({ ...shareImageSize, fit: "cover", position: "top" })
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(file);
}

const cv = await renderCv();
await writeFile(`${root}dist${cv.path}`, cv.pdf);

// lastmod = date of the last commit that changed what visitors see, not the build date,
// so redeploys without content changes do not claim a new modification.
// Omitted when git history is unavailable (CI checks out full history).
function contentLastModified() {
  try {
    const date = execFileSync("git", ["log", "-1", "--format=%cs", "--", "src", "public", "index.html"], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null;
  } catch {
    return null;
  }
}

const lastmod = contentLastModified();
const pageUrls = paths.filter((path) => path !== "/404/").map((path) => new URL(path, siteUrl).href);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pageUrls.flatMap((url) => [
    "  <url>",
    `    <loc>${url}</loc>`,
    ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
    "  </url>",
  ]),
  "</urlset>",
  "",
].join("\n");
await writeFile(`${root}dist/sitemap.xml`, sitemap);

await rm(`${root}dist-ssr`, { recursive: true, force: true });

console.log(`prerendered ${paths.length} pages (${totalKb.toFixed(1)} kB of HTML): ${paths.join(", ")}`);
console.log(`wrote ${images.length} share images: ${images.map((image) => image.path).join(", ") || "none"}`);
console.log(`rendered ${(cv.pdf.length / 1024).toFixed(1)} kB CV into dist${cv.path}`);
console.log(
  `wrote dist/sitemap.xml with ${pageUrls.length} URLs (lastmod ${lastmod ?? "omitted: no git history"})`,
);
