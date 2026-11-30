import { findProject, projectPath } from "../data/projects.ts";
import { site } from "../data/site.ts";
import { escapeHtml } from "./html.ts";
import { projectShareImagePath, shareImageSize } from "./images.ts";

export interface PageMeta {
  title: string;
  description: string;
  /** Absolute canonical URL; null for pages that must not be indexed. */
  canonical: string | null;
  /** og:type: the home and 404 pages are the site; a project page is an article about one project. */
  type: "website" | "article";
  /** Link-preview image: absolute URL and alt text, always 1200×630. */
  image: { url: string; alt: string };
}

const siteImage = (): PageMeta["image"] => ({
  url: new URL("/og.png", site.url).href,
  alt: `${site.fullName}, ${site.role}`,
});

const projectPattern = /^\/projects\/([^/]+)\/?$/;

/** Title, description, and canonical URL for a path. Shared by the prerender and client navigation. */
export function pageMeta(pathname: string): PageMeta {
  if (pathname === "/" || pathname === "") {
    return {
      title: site.title,
      description: site.description,
      canonical: site.url,
      type: "website",
      image: siteImage(),
    };
  }

  const id = projectPattern.exec(pathname)?.[1];
  const project = id ? findProject(id) : undefined;
  if (project) {
    return {
      title: `${project.name} — ${site.fullName}`,
      description: project.summary,
      canonical: new URL(projectPath(project.id), site.url).href,
      type: "article",
      // A project with screenshots previews its first one; the others share the site card.
      image: project.gallery?.[0]
        ? {
            url: new URL(projectShareImagePath(project.id), site.url).href,
            alt: project.gallery[0].alt,
          }
        : siteImage(),
    };
  }

  return {
    title: `Page not found — ${site.fullName}`,
    description: site.description,
    canonical: null,
    type: "website",
    image: siteImage(),
  };
}

/** The page-specific head tags, written by the prerender between <!--page-meta--> markers. */
export function pageHeadHtml(pathname: string): string {
  const meta = pageMeta(pathname);
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const image = escapeHtml(meta.image.url);
  const imageAlt = escapeHtml(meta.image.alt);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    meta.canonical
      ? `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`
      : `<meta name="robots" content="noindex" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    ...(meta.canonical ? [`<meta property="og:url" content="${escapeHtml(meta.canonical)}" />`] : []),
    `<meta property="og:type" content="${meta.type}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="${shareImageSize.width}" />`,
    `<meta property="og:image:height" content="${shareImageSize.height}" />`,
    `<meta property="og:image:alt" content="${imageAlt}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${imageAlt}" />`,
  ].join("\n    ");
}
