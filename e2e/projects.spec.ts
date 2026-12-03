import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { projectPath, visibleProjects } from "../src/data/projects.ts";
import { site } from "../src/data/site.ts";

const charity = visibleProjects().find((project) => project.id === "charity-admin-panel");
if (!charity) {
  throw new Error("The charity admin project is missing from src/data/projects.ts");
}

async function seriousViolations(page: Page) {
  await page.addStyleTag({
    content: "[data-reveal]{opacity:1!important;transform:none!important}",
  });
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  return results.violations
    .filter((violation) => violation.impact === "serious" || violation.impact === "critical")
    .map((violation) => `${violation.id}: ${violation.help}`);
}

function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });
  return errors;
}

test("prerenders a page for every published project, readable without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();

  for (const project of visibleProjects()) {
    await page.goto(projectPath(project.id));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(project.name);
    await expect(page).toHaveTitle(`${project.name} — ${site.fullName}`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new URL(projectPath(project.id), site.url).href,
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", project.summary);
  }

  await context.close();
});

test("project pages preview their first screenshot when shared, others the site card", async ({
  page,
  request,
}) => {
  for (const project of visibleProjects()) {
    await page.goto(projectPath(project.id));
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");

    const first = project.gallery?.[0];
    const image = first
      ? new URL(`${projectPath(project.id)}og.jpg`, site.url).href
      : new URL("/og.png", site.url).href;
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", image);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", image);
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
      "content",
      first ? first.alt : `${site.fullName}, ${site.role}`,
    );

    // The image is served from this build, not just referenced.
    const response = await request.get(new URL(image).pathname);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe(first ? "image/jpeg" : "image/png");
  }
});

test("hydrates a project page without errors", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto(projectPath(charity.id));
  await page.waitForLoadState("networkidle");
  expect(errors).toEqual([]);
});

test("lists selected work in order, with a screenshot on the charity admin card", async ({
  page,
}) => {
  await page.goto("/");
  const titles = await page.locator("#work article h3").allTextContents();
  expect(titles.slice(0, 4)).toEqual([
    "Tournament Bracket Builder",
    "Charity platform admin panel",
    "Garden society management panel",
    "Kingdom Defense",
  ]);

  // Concepts and experiments are unpublished, so there is no Exploring section.
  await expect(page.getByRole("heading", { name: "Exploring" })).toHaveCount(0);

  // A project with screenshots shows the first one instead of its SVG cover,
  // and the srcset names the large file at its real width.
  for (const project of visibleProjects()) {
    const card = page.locator("#work article").filter({ has: page.getByRole("heading", { name: project.name }) });
    const first = project.gallery?.[0];
    if (first) {
      await expect(card.locator("img")).toHaveAttribute(
        "srcset",
        `/projects/${first.file}-960.webp 960w, /projects/${first.file}-1920.webp ${first.width}w`,
      );
    } else {
      await expect(card.locator("img")).toHaveCount(0);
    }
  }
});

test("keeps cards short and shows the points and full stack on the project page", async ({ page }) => {
  const project = visibleProjects().find((item) => item.id === "kingdom-defense");
  if (!project) throw new Error("kingdom-defense is not published");
  const hidden = project.technologies.length - 6;
  expect(hidden).toBeGreaterThan(0);

  await page.goto("/");
  const card = page.locator("#work article").filter({ has: page.getByRole("heading", { name: project.name }) });
  await expect(card.getByText(project.achievements[0])).toHaveCount(0);
  await expect(card.getByText(`+${hidden} more`)).toBeVisible();
  await expect(card.getByText(project.technologies.at(-1)!, { exact: false })).toHaveCount(0);

  await page.goto(projectPath(project.id));
  for (const item of project.achievements) {
    await expect(page.getByText(item)).toBeVisible();
  }
  await expect(page.getByText(project.technologies.join(" · "))).toBeVisible();
  await expect(page.getByText(/\+\d+ more/)).toHaveCount(0);
});

test("opens a project page client-side from its card and comes back", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/");
  // A full page load would drop this marker.
  await page.evaluate(() => Object.assign(window, { __spaMarker: true }));

  await page.getByRole("link", { name: charity.name, exact: true }).click();
  await expect(page).toHaveURL(projectPath(charity.id));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(charity.name);
  await expect(page).toHaveTitle(`${charity.name} — ${site.fullName}`);
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  expect(await page.evaluate(() => "__spaMarker" in window)).toBe(true);

  await page.goBack();
  await expect(page).toHaveURL("/");
  await expect(page).toHaveTitle(site.title);
  await expect(page.locator("#work")).toBeAttached();
  expect(await page.evaluate(() => "__spaMarker" in window)).toBe(true);
  expect(errors).toEqual([]);
});

test("header section links work from a project page", async ({ page, isMobile }) => {
  await page.goto(projectPath(charity.id));
  await page.evaluate(() => Object.assign(window, { __spaMarker: true }));

  if (isMobile) {
    await page.getByRole("button", { name: "Menu" }).click();
  }
  await page.getByRole("navigation", { name: "Sections" }).getByRole("link", { name: "Skills" }).click();

  await expect(page).toHaveURL(/\/#skills$/);
  await expect(page.locator("#skills")).toBeInViewport();
  expect(await page.evaluate(() => "__spaMarker" in window)).toBe(true);
});

test("'All work' returns to the list, and 'Next project' moves on", async ({ page }) => {
  await page.goto(projectPath(charity.id));

  const projects = visibleProjects();
  const next = projects[(projects.indexOf(charity) + 1) % projects.length];
  await page.getByRole("navigation", { name: "More work" }).getByRole("link").click();
  await expect(page).toHaveURL(projectPath(next.id));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(next.name);

  await page.getByRole("link", { name: "All work" }).click();
  await expect(page).toHaveURL(/\/#work$/);
  await expect(page.locator("#work")).toBeInViewport();
});

test("gallery opens a lightbox that pages through screenshots and closes", async ({
  page,
  isMobile,
}) => {
  await page.goto(projectPath(charity.id));
  const images = charity.gallery ?? [];
  expect(images.length).toBeGreaterThan(1);

  const thumbnail = page.getByRole("button", { name: `Open screenshot 1 of ${images.length}: ${images[0].alt}` });
  await thumbnail.click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("img", { name: images[0].alt })).toBeVisible();
  await expect(dialog.getByText(`1 / ${images.length}`)).toBeVisible();

  if (isMobile) {
    await dialog.getByRole("button", { name: "Next screenshot" }).click();
  } else {
    await page.keyboard.press("ArrowRight");
  }
  await expect(dialog.getByRole("img", { name: images[1].alt })).toBeVisible();
  await expect(dialog.getByText(`2 / ${images.length}`)).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(thumbnail).toBeFocused();
});

test("project page has no serious accessibility violations", async ({ page }) => {
  await page.goto(projectPath(charity.id));
  expect(await seriousViolations(page)).toEqual([]);
});

test.describe("project page in the dark colour scheme", () => {
  test.use({ colorScheme: "dark" });

  test("has no serious accessibility violations", async ({ page }) => {
    await page.goto(projectPath(charity.id));
    expect(await seriousViolations(page)).toEqual([]);
  });
});

test("serves a not-found page that is not indexed", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/404.html");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await page.waitForLoadState("networkidle");
  expect(errors).toEqual([]);
});

test("lists every project page in the sitemap", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const project of visibleProjects()) {
    expect(xml).toContain(`<loc>${new URL(projectPath(project.id), site.url).href}</loc>`);
  }
  expect(xml).not.toContain("404");
});

test("a project page never scrolls sideways at 320px", async ({ page, isMobile }) => {
  test.skip(isMobile, "runs once, with an explicit viewport");
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(projectPath(charity.id));
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});
