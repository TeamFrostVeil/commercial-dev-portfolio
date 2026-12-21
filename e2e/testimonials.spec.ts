import AxeBuilder from "@axe-core/playwright";
import {expect, test, type Page} from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];

const VIEWPORTS = [
    {width: 320, height: 812},
    {width: 375, height: 812},
    {width: 768, height: 1024},
    {width: 1440, height: 900},
] as const;

const A11Y_VIEWPORTS = [
    {width: 1440, height: 900},
    {width: 768, height: 1024},
    {width: 375, height: 812},
] as const;

const COLOR_SCHEMES = ["light", "dark"] as const;

const expectTheme = async (page: Page, scheme: "light" | "dark") => {
    if (scheme === "dark") {
        await expect(page.locator("html")).toHaveClass(/\bdark\b/);
    } else {
        await expect(page.locator("html")).not.toHaveClass(/\bdark\b/);
    }
};

test.describe("Testimonials section", () => {
    test("Home page renders the Testimonials section with semantic figure, blockquote, and figcaption", async ({page}) => {
        await page.goto("/", {waitUntil: "networkidle"});

        const section = page.locator("section#Testimonials");
        await expect(section).toBeVisible();
        await expect(section.getByRole("heading", {level: 2, name: "Testimonials"})).toBeVisible();

        const figures = section.locator("figure");
        await expect(figures).toHaveCount(3);
        await expect(section.locator("figure blockquote")).toHaveCount(3);
        await expect(section.locator("figure figcaption")).toHaveCount(3);
        await expect(section.getByText("Jordan Alvarez")).toBeVisible();
        await expect(section.getByText("Engineering Manager · Northstar Logistics")).toBeVisible();
    });

    test("Root html element carries the configured lang attribute", async ({page}) => {
        await page.goto("/", {waitUntil: "networkidle"});

        await expect(page.locator("html")).toHaveAttribute("lang", "en");
    });

    for (const viewport of VIEWPORTS) {
        for (const scheme of COLOR_SCHEMES) {
            test("Home page with Testimonials has no horizontal overflow at " + viewport.width + "px in " + scheme + " mode", async ({page}) => {
                await page.setViewportSize({width: viewport.width, height: viewport.height});
                await page.emulateMedia({colorScheme: scheme});
                await page.goto("/", {waitUntil: "networkidle"});
                await expectTheme(page, scheme);

                const overflow = await page.evaluate(() => {
                    const root = document.documentElement;
                    return {scrollWidth: root.scrollWidth, clientWidth: root.clientWidth};
                });
                expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);
            });
        }
    }
});

for (const viewport of A11Y_VIEWPORTS) {
    test.describe("Testimonials accessibility (" + viewport.width + "x" + viewport.height + ")", () => {
        test.use({viewport: {width: viewport.width, height: viewport.height}});

        for (const scheme of COLOR_SCHEMES) {
            test("Home page with Testimonials has zero WCAG 2.0/2.1 A/AA violations in " + scheme + " mode", async ({page}) => {
                await page.emulateMedia({colorScheme: scheme});
                await page.goto("/", {waitUntil: "networkidle"});
                await expectTheme(page, scheme);

                const results = await new AxeBuilder({page}).withTags(WCAG_TAGS).analyze();
                expect(results.violations).toEqual([]);
            });
        }
    });
}
