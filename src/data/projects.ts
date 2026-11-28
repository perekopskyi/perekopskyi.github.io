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
    technologies: [],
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
    published: true,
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
    published: true,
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
