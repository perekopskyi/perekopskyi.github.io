# Decisions

Standing scope, content, design, and performance decisions for this site. They still apply; change them deliberately, not by drift, and update this file in the same pull request.

The site has one job: help a hiring manager verify a senior full-stack CV in five minutes.

## Scope

- A home page with in-page anchors plus one page per published project. Client routing uses TanStack Router with code-based routes in `src/router.tsx`. Every route is prerendered to its own HTML file, and `dist/404.html` covers unknown URLs. Case studies extend the project page.
- English only. No analytics, no third-party scripts, no contact form, no backend for the page itself.
- The old HTML/CSS exercises (`/strict/`, `/YouTubeOnJS/`, …) were removed on purpose; they live in git history.

## Content honesty

- No employers, numbers, links, or skills that the owner has not confirmed. All copy lives in `src/data/*`.
- Selected work shows only built products, one card each. Concepts and experiments stay `published: false`, so there is no "Exploring" section; if one is published again, it says so in a visible text label ("Concept", "Experiment") and describes what it *explores*, never what it *delivered*.
- Commercial or NDA work stays `published: false` until it can be described without breaking confidentiality. NDA work can be published without the product name, as the charity admin panel is.
- Screenshots never show personal data or test numbers presented as results. Personal data is blurred before an image enters the repository; the originals stay out of git.
- The CV PDF lists outcomes only for live projects and stays at two pages. Pet projects (`inCv: false`) are on the site only.
- Certifications sit below Education in the Experience section, not in their own nav section, until there are several substantial ones. Each course name links to the issuer's public verification page; course length is not shown. The CV lists them one line each, without links.

## Design

- Editorial, not a SaaS template: warm paper ground, serif display (Fraunces, about weight 520) for the hero and section titles only, Public Sans for reading. One deep green accent for availability, links, and focus. Tokens live in `src/index.css`.
- Left-aligned, 1120px content width, hero not centered. Projects are full-width alternating rows with a large muted index instead of badges; skills are one quiet line per group, no pills; Contact is the single dark band.
- Home page cards show the summary and the first six technologies with a "+N more" count; the points list and the full stack live on the project page. Each role shows its outcomes; its scope starts collapsed behind "Show scope".
- Motion: opacity plus a 12px rise, about 500 ms, ease-out, once. Sticky header with a hairline. No glow, gradient mesh, glassmorphism, or looping animation.
- Route changes use the native View Transitions API: the page fades out and the new one rises in, the header stays still, and a project's media morphs between its card and its page. The gallery lightbox and the mobile menu animate in. Reduced motion turns all of it off.
- Status is never conveyed by colour alone. Muted text keeps at least 4.5:1 contrast on paper.
- Dark mode follows `prefers-color-scheme` by default. A moon/sun icon button in the header, sized like the nav text, stores an explicit choice; an inline head script applies it before first paint, so the prerendered page never flashes the wrong theme. Choosing the system theme clears the stored choice. Both themes keep the same roles: warm paper, ink, one green accent. Contact stays the one dark band in both themes: light text on a generated dark topographic texture (`public/contact/`), with its own `night` and `on-night` tokens, so it no longer turns bright in dark mode.
- The page never scrolls sideways down to 320px wide; e2e checks 320, 360, and Pixel 7 widths.

## Performance

- Fonts are self-hosted, latin subset, `font-display: swap`, only the weights in use.
- Screenshots live in `public/projects/<project>/` as WebP at 960w and 1920w (`<name>-960.webp`, `<name>-1920.webp`; narrower captures are not upscaled), served with `srcset`, explicit `width` and `height`, `decoding="async"`, and `loading="lazy"` except above the fold. A project page's link preview (`og:image`, `og:type` `article`) is its first screenshot, cropped to 1200×630 JPEG at build time, so no extra image is committed; projects without screenshots use the site card. The Lighthouse budget (performance ≥ 0.9; accessibility, best practices, SEO ≥ 0.95) checks `/`, the charity admin page, and the Bracket Builder page, which carries the largest gallery.
- Framer Motion is the only animation library; route transitions use the browser's View Transitions API and CSS. TanStack Router added about 31 kB gzip of JavaScript (123 → 154 kB). Revisit if the bundle grows further.

## Not on the site

Skill progress bars, typing animations, 3D, fabricated testimonials, a command palette for its own sake. At senior level these read as noise.
