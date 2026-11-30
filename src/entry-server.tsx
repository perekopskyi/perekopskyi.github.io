import { renderToBuffer } from "@react-pdf/renderer";
import { createMemoryHistory, RouterProvider } from "@tanstack/react-router";
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { CvDocument } from "./cv/CvDocument.tsx";
import { cvPath } from "./data/cv.ts";
import { visibleProjects } from "./data/projects.ts";
import { site } from "./data/site.ts";
import { projectShareImagePath, shareImageSize } from "./lib/images.ts";
import { pageHeadHtml } from "./lib/pageMeta.ts";
import { createAppRouter, prerenderPaths } from "./router.tsx";

/** Renders one page to HTML at build time. See scripts/prerender.mjs. */
export async function render(path: string): Promise<string> {
  const router = createAppRouter(createMemoryHistory({ initialEntries: [path] }));
  await router.load();
  return renderToString(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
}

/** Paths to prerender, and the page-specific head tags for each. */
export { pageHeadHtml, prerenderPaths };

/**
 * Link-preview images to generate: each project with screenshots gets its first
 * one cropped to the share size. `source` is relative to public/, `path` to dist/.
 */
export function shareImages(): { source: string; path: string }[] {
  return visibleProjects().flatMap((project) => {
    const first = project.gallery?.[0];
    return first ? [{ source: `projects/${first.file}-1920.webp`, path: projectShareImagePath(project.id) }] : [];
  });
}

export { shareImageSize };

/** Canonical site URL, used for sitemap.xml. */
export const siteUrl: string = site.url;

/** Renders the CV PDF from the same data as the page. */
export async function renderCv(): Promise<{ path: string; pdf: Buffer }> {
  return { path: cvPath, pdf: await renderToBuffer(<CvDocument />) };
}
