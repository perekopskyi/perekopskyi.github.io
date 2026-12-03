import type { Project } from "../types/content.ts";

/**
 * Featured work. A project is rendered (and gets its own page) only when
 * `published` is true and `name` and `summary` are non-empty. Leave url,
 * githubUrl, and technologies empty until they are confirmed. Do not add
 * metrics that are not already stated here.
 */
export const projects: Project[] = [
  {
    id: "sport-bracket-builder",
    name: "Tournament Bracket Builder",
    summary:
      "A tournament management application I architected and launched at LOW6, from scratch to production in two months, with AI-assisted development tools. The product is a reusable tournament architecture, so standing up another sport does not mean starting over.",
    category: "LOW6",
    // From the three apps' package.json: public bracket, admin builder, and backend service.
    technologies: [
      "React",
      "TypeScript",
      "TanStack Router",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS",
      "Radix UI",
      "i18next",
      "Node.js",
      "Fastify",
      "PostgreSQL",
      "Drizzle ORM",
      "Redis",
      "Azure Blob Storage",
      "Vitest",
    ],
    achievements: [
      "Reached 10,000+ users.",
      "Built a reusable tournament architecture.",
      "Simplified creation of new sports tournaments.",
      "Improved extensibility and scalability.",
    ],
    status: "live",
    statusLabel: "In production",
    published: true,
    cover: "bracket",
    gallery: [
      {
        file: "bracket-builder/public-bracket",
        alt: "Public bracket for a 64-team tournament: the East region from the Round of 64 to the Elite 8, with seeds, win percentages, and possible points per pick",
        width: 1661,
        height: 1144,
      },
      {
        file: "bracket-builder/admin-brackets",
        alt: "Admin panel: brackets across customers with size, participants, pick deadlines, and status (customer names blurred)",
        width: 1856,
        height: 1142,
      },
      {
        file: "bracket-builder/admin-tournaments",
        alt: "Admin panel: tournaments as reusable presets, each with its bracket count and status",
        width: 1858,
        height: 1142,
      },
      {
        file: "bracket-builder/admin-settings",
        alt: "Admin panel: custom round and region names per tournament, and leaderboard name display",
        width: 1852,
        height: 1139,
      },
      {
        file: "bracket-builder/admin-assets",
        alt: "Admin panel: image library with folders and files for bracket pages (client branding blurred)",
        width: 1858,
        height: 1144,
      },
      {
        file: "bracket-builder/hockey-full-view",
        alt: "Public bracket for a hockey playoff challenge: the full view of both conferences from the Sweet 16 to the Championship, with seeds and series scores",
        width: 1920,
        height: 1041,
      },
      {
        file: "bracket-builder/leaderboard",
        alt: "Public leaderboard: rank and points per player for the selected tournament (player names blurred)",
        width: 1920,
        height: 1035,
      },
    ],
  },
  {
    id: "charity-admin-panel",
    name: "Charity platform admin panel",
    summary:
      "The admin panel of a charity donation platform where foundations, businesses, and projects raise money and goods, and donors earn cashback and bonuses. I built the frontend as a volunteer in 2026. The product is under NDA, so it is not named here.",
    category: "Volunteer",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "next-intl",
      "Formik",
      "Yup",
      "Cypress",
      "AWS",
    ],
    achievements: [
      "Dashboard with KPI cards and cash and product donation charts.",
      "Management sections for funds, businesses, projects, products, orders, categories, and reports.",
      "Loyalty program and bonus management.",
      "Profile with a password change form.",
      "Interface localisation with next-intl.",
      "Form validation with Formik and Yup; end-to-end tests with Cypress.",
    ],
    status: "mvp",
    statusLabel: "MVP",
    published: true,
    // Test data only. Personal data and non-English labels are blurred.
    gallery: [
      {
        file: "charity-admin/dashboard",
        alt: "Dashboard: donation totals, a monthly chart of cash and product donations, and products transferred by category",
        width: 1920,
        height: 1063,
      },
      {
        file: "charity-admin/profile",
        alt: "Profile page with personal information (blurred) and a password change form",
        width: 1920,
        height: 1065,
      },
    ],
  },
  {
    id: "prydniprovets",
    name: "Garden society management panel",
    summary:
      "An MVP of the management panel for a garden society. Members can register, and the board keeps plots, electricity readings, community projects, and meetings in one place.",
    category: "Product",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Node.js",
      "Fastify",
      "PostgreSQL",
      "Drizzle ORM",
      "Redis",
      "MongoDB",
      "Vercel",
      "Railway",
    ],
    achievements: [
      "Member registration.",
      "Plot records.",
      "Electricity readings.",
      "Community projects.",
      "Meetings.",
    ],
    status: "mvp",
    statusLabel: "MVP",
    published: true,
    cover: "garden",
    // Captured from a local dev build in English; names and emails are blurred.
    gallery: [
      {
        file: "garden-panel/plots",
        alt: "Board panel plot register: 396 plots with account numbers, owner, street, area, and reading status, with search, a filter, and export",
        width: 1920,
        height: 1200,
      },
      {
        file: "garden-panel/plot",
        alt: "A plot card with tabs for overview, owners, electricity, and history; the owner's name is blurred",
        width: 1920,
        height: 1200,
      },
      {
        file: "garden-panel/users",
        alt: "Users list with roles such as Administrator, Gardener, and Plot user, and registration dates; names and emails are blurred",
        width: 1920,
        height: 1200,
      },
      {
        file: "garden-panel/projects",
        alt: "Community projects with sample data: a power line upgrade, alley lighting, and a road repair, each with its stage and fundraising progress",
        width: 1920,
        height: 1200,
      },
      {
        file: "garden-panel/register",
        alt: "Create an account dialog on the public site with first name, last name, patronymic, email, and password fields",
        width: 1920,
        height: 1200,
      },
    ],
  },
  {
    id: "kingdom-defense",
    name: "Kingdom Defense",
    summary:
      "A browser tower defense game I built as a pet project with AI-assisted development tools. A fixed-step simulation runs apart from the PixiJS renderer, the animated pixel art is drawn in code, and a Fastify and PostgreSQL backend keeps accounts and a leaderboard. It runs in Docker on my home server.",
    category: "Game",
    // From the web, API, and shared packages' package.json.
    technologies: [
      "TypeScript",
      "React",
      "PixiJS",
      "GSAP",
      "Zustand",
      "Zod",
      "Vite",
      "Node.js",
      "Fastify",
      "PostgreSQL",
      "Drizzle ORM",
      "Vitest",
      "Playwright",
      "Docker",
      "GitHub Actions",
    ],
    achievements: [
      "Ten waves, five enemy types including a boss, and four tower types with three upgrade levels each.",
      "Fixed-step game loop and state machine for waves, pause, game speed, victory, and defeat.",
      "Pixel art written as palette data, packed into one texture atlas at startup, and scaled pixel-perfect to any screen.",
      "Accounts with JWT, saved scores, and a leaderboard on Fastify, PostgreSQL, and Drizzle ORM.",
      "Unit, integration, and Playwright end-to-end tests in GitHub Actions CI.",
    ],
    status: "mvp",
    statusLabel: "Pet project",
    published: true,
    inCv: false,
    // Captured from a dev scenario that sends every enemy type in one wave.
    gallery: [
      {
        file: "kingdom-defense/battle",
        alt: "Kingdom Defense mid-wave: a crowned ogre boss, goblins, and bats march along a dirt road past archer, mage, cannon, and poison towers toward a castle",
        width: 1920,
        height: 1440,
      },
      {
        file: "kingdom-defense/boss",
        alt: "The boss leaves the cave at the start of the road under a \"The warlord approaches!\" banner while towers fire at the enemies ahead of it",
        width: 1920,
        height: 1440,
      },
      {
        file: "kingdom-defense/tower",
        alt: "A selected level 2 mage tower with its range circle and a panel showing damage, range, attack rate, and upgrade and sell buttons",
        width: 1920,
        height: 1440,
      },
      {
        file: "kingdom-defense/build",
        alt: "Build phase before the first wave: eight towers placed along the road, the tower bar with prices below, and a hint on how to build",
        width: 1920,
        height: 1440,
      },
      {
        file: "kingdom-defense/menu",
        alt: "Main menu over the dimmed map: the Kingdom Defense title, Start game and Leaderboard buttons, and a link to sign in to save scores",
        width: 1920,
        height: 1440,
      },
    ],
  },
  {
    id: "react-performance-monitor",
    name: "React Performance Monitor",
    summary:
      "A concept for a Chrome DevTools extension and a small SaaS that would monitor React application performance. This is a pet project, not a completed production product.",
    category: "Developer tooling",
    technologies: [],
    achievements: [
      "Component render analysis for a running React tree.",
      "A single place to watch runtime performance.",
      "Core Web Vitals alongside render cost.",
      "Recommendations for what to optimize next.",
    ],
    status: "concept",
    statusLabel: "Concept",
    published: false,
    cover: "monitor",
  },
  {
    id: "ai-e2e-test-generator",
    name: "AI E2E Test Generator",
    summary:
      "An experimental idea for an AI-assisted tool that would analyze a running website and draft end-to-end testing scenarios. It is not a completed product.",
    category: "Testing",
    technologies: [],
    achievements: [
      "DOM analysis of a running page.",
      "UI intent detection.",
      "Automated test scenario generation.",
      "A path toward Playwright integration.",
    ],
    status: "experimental",
    statusLabel: "Experiment",
    published: false,
    cover: "e2e",
  },
  {
    id: "commercial-product",
    name: "Commercial product",
    summary: "",
    category: "Commercial",
    technologies: [],
    achievements: [],
    status: "confidential",
    statusLabel: "Commercial",
    published: false,
    cover: "commercial",
  },
];

export function isVisible(project: Project): boolean {
  return project.published && project.name.trim() !== "" && project.summary.trim() !== "";
}

/** Projects shown on the page; each one also gets /projects/<id>/. */
export function visibleProjects(): Project[] {
  return projects.filter(isVisible);
}

export function findProject(id: string): Project | undefined {
  return visibleProjects().find((project) => project.id === id);
}

export function projectPath(id: string): string {
  return `/projects/${id}/`;
}
