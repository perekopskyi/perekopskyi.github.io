import {
  createRootRoute,
  createRoute,
  createRouter,
  notFound,
  type RouterHistory,
} from "@tanstack/react-router";
import { App } from "./App.tsx";
import { HomePage } from "./components/pages/HomePage.tsx";
import { NotFoundPage } from "./components/pages/NotFoundPage.tsx";
import { ProjectRoute } from "./components/pages/ProjectRoute.tsx";
import { findProject, projectPath, visibleProjects } from "./data/projects.ts";

const rootRoute = createRootRoute({
  component: App,
  notFoundComponent: NotFoundPage,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const projectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/projects/$projectId",
  // All data is static, so this resolves synchronously on the server and the client.
  loader: ({ params }) => {
    const project = findProject(params.projectId);
    if (!project) {
      throw notFound();
    }
    return project;
  },
  component: ProjectRoute,
});

const routeTree = rootRoute.addChildren([homeRoute, projectRoute]);

/**
 * One router definition for the prerender (memory history) and the browser.
 * Trailing slashes match how GitHub Pages serves dist/projects/<id>/index.html.
 */
export function createAppRouter(history: RouterHistory) {
  return createRouter({
    routeTree,
    history,
    trailingSlash: "always",
    scrollRestoration: true,
    // Animate page changes only; in-page anchor links just scroll.
    defaultViewTransition: {
      types: ({ pathChanged }) => (pathChanged ? ["page"] : false),
    },
  });
}

/** Every path the prerender writes. "/404/" becomes dist/404.html, which GitHub Pages serves for unknown URLs. */
export function prerenderPaths(): string[] {
  return ["/", ...visibleProjects().map((project) => projectPath(project.id)), "/404/"];
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof createAppRouter>;
  }
}
