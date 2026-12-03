# CLAUDE.md

Install dependencies at their latest version with `pnpm add <package>@latest` (`-D` for dev dependencies; `pnpm install` takes no package names). Never edit dependency lists in package.json by hand.
Change scripts with `npm pkg set 'scripts.<name>=…'`.

Review and suggest updates for CLAUDE.md after task completion. Re-read CLAUDE.md after each update.

## Project

Personal portfolio of Yevhenii Perekopskyi, Senior Full-stack Engineer, at <https://perekopskyi.github.io/>. Its job is to help land a senior full-stack role: a hiring manager should be able to verify the CV in five minutes. Priorities and open work live in `ROADMAP.md`, a private file that is git-ignored and never committed: check it before starting a feature and update its status table when a PR opens or merges. Public scope, content, design, and performance decisions live in `docs/decisions.md`; update it in the same PR when a decision changes.

All site copy, code, and comments are in English.

## Environment

Node >= 22.13 is required; the system Node 20 cannot run pnpm. Use e.g. `export PATH=~/.nvm/versions/node/v22.21.0/bin:$PATH`.

## Architecture

Static site: Vite 8, React 19, TypeScript (strict), Tailwind CSS 4, TanStack Router, Framer Motion, Lucide. No backend, no UI kit.

- **Content is data.** All copy lives in `src/data/*` (`site.ts`, `experience.ts` for roles, education, and certifications, `projects.ts`, `skills.ts`, `cv.ts`); components only render it. Dates are ISO strings formatted with `monthYear()` in `src/lib/dates.ts`, never `Date`, so prerendered and client markup match. Types are in `src/types/content.ts`.
- **Screenshots.** A project's `gallery` holds WebP files in `public/projects/<project>/` at 960w and 1920w (`<name>-960.webp`, `<name>-1920.webp`; a narrower capture keeps its own width in the `-1920` file and in `width`/`height`, never upscaled); the first one replaces the SVG cover on the card, and the prerender crops it with `sharp` to `dist/projects/<id>/og.jpg` (1200×630) as the page's `og:image`; projects without screenshots share `public/og.png`. Blur personal data and test numbers that could read as results before an image enters the repo, and keep the originals out of git.
- **Never invent facts.** No employers, numbers, links, or skills that are not already in `src/data` or confirmed by the owner. Records with `published: false` (or empty required fields) stay off the page and out of the nav.
- **One source of truth for meta tags.** `index.html` uses `%SITE_*%` placeholders that the `siteMeta` plugin in `vite.config.ts` fills from `site.ts` (title, description, OG, JSON-LD). Do not hard-code the name or role in `index.html`. Page-specific tags (title, description, canonical, OG and Twitter title, description, type, and image) sit between `<!--page-meta-->` markers; the prerender replaces that block per page from `pageHeadHtml()` in `src/lib/pageMeta.ts`, and the client updates `document.title` from `pageMeta()` after navigation.
- **Routing.** TanStack Router with code-based routes in `src/router.tsx`: `/`, `/projects/$projectId/` for every project in `visibleProjects()`, and a root not-found page. `trailingSlash: "always"` matches how GitHub Pages serves `dist/projects/<id>/index.html`. Links to routes use `Link`; the header's section links are plain `<a href="/#id">` navigated with `navigate()`, because `Link` marks every `/` link `aria-current="page"`. Route changes animate through `defaultViewTransition` and the `::view-transition-*` CSS in `src/index.css`.
- **Prerendered.** `pnpm build` runs the client build, an SSR build of `src/entry-server.tsx`, then `scripts/prerender.mjs`, which renders every path from `prerenderPaths()` (memory history, `await router.load()`, `renderToString`) into `dist/index.html`, `dist/projects/<id>/index.html`, and `dist/404.html`. `main.tsx` sets `router.ssr`, awaits `router.load()`, then hydrates when markup exists; skipping either causes a hydration mismatch. Server and client must render identical markup: no `Date`, `window`, or media queries during render (use `__BUILD_YEAR__`), and `Reveal` must always render `motion.div`. Browser-only state (for example `useActiveSection` in `src/hooks/`) starts empty and updates in an effect after mount.
- **CV PDF.** The same prerender step renders `src/cv/CvDocument.tsx` with `@react-pdf/renderer` to `dist/<Full-Name>-CV.pdf`. Keep it ATS-friendly: built-in fonts, real text, no letter-spaced headings. Contacts and URLs are plain text, never clickable links (the e2e test fails on link annotations). The download link shows only when `cvLinked()` is true (at least one published role). The CV stays at two pages at most (e2e checks it); it lists bullet points only for live projects, so MVP feature lists stay on the site. `Section` keeps each title in one unbreakable block with its first entry, so a title never ends a page alone.
- **Sitemap.** `dist/sitemap.xml` is generated in the same step from `site.url` and lists every prerendered page except the 404. `lastmod` is the date of the last commit touching `src/`, `public/`, or `index.html` (CI checks out full history for this); there is no `public/sitemap.xml`.
- **Accessibility.** Keep the skip link, landmarks, visible focus, `min-h-11` touch targets, `sr-only` "(opens in a new tab)" on external links, and reduced-motion support (`MotionConfig reducedMotion="user"`).
- Design tokens (paper, ink, muted, line, panel, accent, night, on-night; Fraunces serif + Public Sans) are in `src/index.css` under `@theme`, each as `light-dark(light, dark)`. `night` and `on-night` hold the same value in both themes: the Contact band stays dark, with light text over a generated texture in `public/contact/`, so never style it with `ink`/`paper`, which swap in dark mode. The theme comes from `color-scheme`: the system by default, or `data-theme` on `<html>` set by the header switch (`src/lib/theme.ts`, `ThemeToggle.tsx`) and restored before paint by the inline script in `index.html`. Reuse them; do not add raw colors. A new token needs both a light and a dark value, and every text pair must keep at least 4.5:1 contrast in both themes (the e2e axe check runs in both).

## Commands

- `pnpm dev` — local dev server (client-rendered, no prerender).
- `pnpm typecheck` / `pnpm lint` (oxlint + markdownlint) / `pnpm build` (typecheck, build, prerender, CV).
- `pnpm lint:md` — [markdownlint](https://github.com/DavidAnson/markdownlint) on every Markdown file: default rules, MD013 (line length) off. Config: `.markdownlint-cli2.jsonc`. Every `.md` file must pass it.
- `pnpm test:e2e` — Playwright (desktop Chrome + Pixel 7) with axe, against the production build. Run `pnpm build` first; install the browser once with `pnpm exec playwright install chromium`.
- `pnpm test:lighthouse` — Lighthouse CI budget on `dist/` (performance ≥ 0.9; accessibility, best practices, SEO ≥ 0.95).
- Before calling work done: typecheck, lint, build, and e2e must pass. Add or update an e2e test for any behaviour change.

## CI and deploy

- `.github/workflows/ci.yml` runs on every PR: dependency audit (`pnpm audit`: production deps fail at moderate, all deps at high), typecheck, lint, build, Playwright, Lighthouse.
- Security overrides for transitive dependencies live in `pnpm-workspace.yaml` (pnpm 11). Add them with `pnpm audit --fix=override`, not `--fix=update` (it also bumps unrelated packages), and give each one a comment with the advisory and when to remove it.
- `.github/workflows/deploy.yml` runs on push to `main`, reuses `ci.yml` as a gate, and deploys `dist/` to GitHub Pages. Merging to `main` publishes the site.

## Pull requests

- One feature per branch and PR. Branch from `main`; if PRs must stack, say so in the description and merge in order.
- Write PR titles and descriptions in English.
- Start the title with the type: `feat:` (new behaviour), `fix:` (bug fix), `docs:`, `ci:`, or `chore:` (tooling, dependencies, config, refactoring without behaviour change).
- Description sections: what changes and why, the roadmap item it covers, and how it was verified.
- Stage files explicitly (`git add <paths>`), never `git add -A`: personal files (`.claude/settings.local.json`, `.env*`) must not reach the public repo.
- Leave changes uncommitted for the owner to review. Commit, push, or open a PR only after the owner confirms; each commit and push needs its own confirmation.

## Claude Code config

`.claude/` is committed: `CLAUDE.md`, `rules/`, `hooks/`, and `settings.json` hold project rules shared by everyone. Personal preferences (status line, notification hooks, plugins) go in `.claude/settings.local.json`, which is git-ignored.
