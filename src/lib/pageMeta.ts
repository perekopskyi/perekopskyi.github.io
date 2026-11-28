import { findProject, projectPath } from "../data/projects.ts";
import { site } from "../data/site.ts";
import { escapeHtml } from "./html.ts";

export interface PageMeta {
  title: string;
  description: string;
  /** Absolute canonical URL; null for pages that must not be indexed. */
  canonical: string | null;
}

const projectPattern = /^\/projects\/([^/]+)\/?$/;

/** Title, description, and canonical URL for a path. Shared by the prerender and client navigation. */
export function pageMeta(pathname: string): PageMeta {
  if (pathname === "/" || pathname === "") {
    return { title: site.title, description: site.description, canonical: site.url };
  }

  const id = projectPattern.exec(pathname)?.[1];
  const project = id ? findProject(id) : undefined;
  if (project) {
    return {
      title: `${project.name} — ${site.fullName}`,
      description: project.summary,
      canonical: new URL(projectPath(project.id), site.url).href,
    };
  }

  return { title: `Page not found — ${site.fullName}`, description: site.description, canonical: null };
}

/** The page-specific head tags, written by the prerender between <!--page-meta--> markers. */
export function pageHeadHtml(pathname: string): string {
  const meta = pageMeta(pathname);
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    meta.canonical
      ? `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`
      : `<meta name="robots" content="noindex" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    ...(meta.canonical ? [`<meta property="og:url" content="${escapeHtml(meta.canonical)}" />`] : []),
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
  ].join("\n    ");
}
