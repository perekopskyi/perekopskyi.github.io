import { renderToBuffer } from "@react-pdf/renderer";
import { createMemoryHistory, RouterProvider } from "@tanstack/react-router";
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { CvDocument } from "./cv/CvDocument.tsx";
import { cvPath } from "./data/cv.ts";
import { site } from "./data/site.ts";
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

/** Canonical site URL, used for sitemap.xml. */
export const siteUrl: string = site.url;

/** Renders the CV PDF from the same data as the page. */
export async function renderCv(): Promise<{ path: string; pdf: Buffer }> {
  return { path: cvPath, pdf: await renderToBuffer(<CvDocument />) };
}
