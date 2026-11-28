import { createBrowserHistory, RouterProvider } from "@tanstack/react-router";
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { pageMeta } from "./lib/pageMeta.ts";
import { createAppRouter } from "./router.tsx";
import "./index.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Root element #root is missing.");
}

const router = createAppRouter(createBrowserHistory());

// After a client-side page change: update the title and move focus to the new
// page's heading, as a full page load would. Anchor links on the same page keep focus.
router.subscribe("onResolved", ({ pathChanged, toLocation }) => {
  if (!pathChanged) {
    return;
  }
  document.title = pageMeta(toLocation.pathname).title;
  if (!toLocation.hash) {
    document.querySelector<HTMLElement>("#content h1")?.focus({ preventScroll: true });
  }
});

const prerendered = root.hasChildNodes();

// Hydrating prerendered HTML: tell the router so it renders the same tree as on
// the server (no extra Suspense boundaries). This is what TanStack's own
// hydrate() sets; there is no dehydrated state because all data is static.
if (prerendered) {
  router.ssr = { manifest: undefined };
}

// Resolve the route before hydrating, so the first client render matches the prerendered HTML.
await router.load();

const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

// The production build ships prerendered HTML; the dev server does not.
if (prerendered) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
