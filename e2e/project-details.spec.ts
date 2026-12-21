import AxeBuilder from "@axe-core/playwright";
import {expect, Page, test} from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];
const FIRST_PROJECT_PATH = "/Projects/personal-fintech-app";
const SECOND_PROJECT_PATH = "/Projects/stick-figure-adventure";
const COLOR_SCHEMES = ["light", "dark"] as const;
const VIEWPORTS = [
    {width: 320, height: 720},
    {width: 375, height: 812},
    {width: 768, height: 1024},
    {width: 1440, height: 900},
] as const;

async function expectTheme(page: Page, scheme: "light" | "dark"): Promise<void> {
    const html = page.locator("html");
    if (scheme === "dark") {
        await expect(html).toHaveClass(/\bdark\b/);
    } else {
        await expect(html).not.toHaveClass(/\bdark\b/);
    }
}

test.describe("Project case-study detail pages", () => {
    test("Navigating from /Projects via Read case study opens the detail page with 200, one h1, metadata, and nav", async ({page}) => {
        await page.goto("/Projects", {waitUntil: "networkidle"});

        const caseStudyLink = page.getByRole("link", {name: /Read case study for Personal Fintech App/i});
        await expect(caseStudyLink).toHaveAttribute("href", FIRST_PROJECT_PATH);

        await caseStudyLink.click();
        await page.waitForURL(`**${FIRST_PROJECT_PATH}`);

        const response = await page.goto(FIRST_PROJECT_PATH, {waitUntil: "networkidle"});
        expect(response?.status()).toBe(200);

        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.getByRole("heading", {level: 1, name: "Personal Fintech App"})).toBeVisible();

        const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
        const ogUrl = await page.locator('meta[property="og:url"]').getAttribute("content");
        expect(canonical).toMatch(/\/Projects\/personal-fintech-app$/);
        expect(ogUrl).toMatch(/\/Projects\/personal-fintech-app$/);

        const backLink = page.getByRole("link", {name: "← Back to Projects"});
        await expect(backLink).toHaveAttribute("href", "/Projects");

        const nextLink = page.getByRole("link", {name: /Next project →/});
        await expect(nextLink).toHaveAttribute("href", SECOND_PROJECT_PATH);

        await nextLink.click();
        await page.waitForURL(`**${SECOND_PROJECT_PATH}`);
        await expect(page.getByRole("heading", {level: 1, name: "Stick Figure Adventure"})).toBeVisible();
        await expect(page.getByRole("link", {name: /← Previous/})).toHaveAttribute("href", FIRST_PROJECT_PATH);
    });

    test("Unknown project slug returns HTTP 404 with no canonical link and no og:url", async ({page}) => {
        const response = await page.goto("/Projects/does-not-exist", {waitUntil: "networkidle"});
        expect(response?.status()).toBe(404);

        await expect(page.getByRole("heading", {level: 1, name: "404"})).toBeVisible();
        await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
        await expect(page.locator('meta[property="og:url"]')).toHaveCount(0);
    });

    test("Project detail pages are listed in /sitemap.xml", async ({request}) => {
        const response = await request.get("/sitemap.xml");
        expect(response.status()).toBe(200);

        const xml = await response.text();
        expect(xml).toContain(`${FIRST_PROJECT_PATH}</loc>`);
        expect(xml).toContain(`${SECOND_PROJECT_PATH}</loc>`);
    });

    for (const route of ["/Projects", FIRST_PROJECT_PATH]) {
        for (const viewport of VIEWPORTS) {
            for (const scheme of COLOR_SCHEMES) {
                test(`${route} has no horizontal overflow at ${viewport.width}px in ${scheme} mode`, async ({page}) => {
                    await page.setViewportSize({width: viewport.width, height: viewport.height});
                    await page.emulateMedia({colorScheme: scheme});
                    await page.goto(route, {waitUntil: "networkidle"});
                    await expectTheme(page, scheme);

                    const overflow = await page.evaluate(() => {
                        const root = document.documentElement;
                        return {scrollWidth: root.scrollWidth, clientWidth: root.clientWidth};
                    });
                    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);
                });
            }
        }
    }
});

for (const route of ["/Projects", FIRST_PROJECT_PATH]) {
    for (const viewport of [VIEWPORTS[3], VIEWPORTS[1]]) {
        test.describe(`${route} accessibility (${viewport.width}x${viewport.height})`, () => {
            test.use({viewport: {width: viewport.width, height: viewport.height}});

            for (const scheme of COLOR_SCHEMES) {
                test(`${route} has zero WCAG 2.0/2.1 A/AA violations in ${scheme} mode`, async ({page}) => {
                    await page.emulateMedia({colorScheme: scheme});
                    await page.goto(route, {waitUntil: "networkidle"});
                    await expectTheme(page, scheme);

                    const results = await new AxeBuilder({page}).withTags(WCAG_TAGS).analyze();
                    expect(results.violations).toEqual([]);
                });
            }
        });
    }
}
