import AxeBuilder from "@axe-core/playwright";
import {expect, Page, test} from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];
const STYLE_GUIDE = "/StyleGuide";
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

test.describe("Style guide page", () => {
    test("Style guide (/StyleGuide) returns HTTP 200 with exactly one h1", async ({page}) => {
        const response = await page.goto(STYLE_GUIDE, {waitUntil: "networkidle"});
        expect(response?.status()).toBe(200);

        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.getByRole("heading", {level: 1, name: "Style Guide"})).toBeVisible();
    });

    test("Style guide (/StyleGuide) has a canonical URL and og:url pointing at /StyleGuide", async ({page}) => {
        await page.goto(STYLE_GUIDE, {waitUntil: "networkidle"});

        const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
        const ogUrl = await page.locator('meta[property="og:url"]').getAttribute("content");
        expect(canonical).toMatch(/\/StyleGuide$/);
        expect(ogUrl).toMatch(/\/StyleGuide$/);
    });

    test("Style guide (/StyleGuide) is listed in /sitemap.xml", async ({request}) => {
        const response = await request.get("/sitemap.xml");
        expect(response.status()).toBe(200);

        expect(await response.text()).toContain("/StyleGuide</loc>");
    });

    test("Style guide (/StyleGuide) is not linked from the header navigation", async ({page}) => {
        await page.goto(STYLE_GUIDE, {waitUntil: "networkidle"});

        await expect(page.locator('header a[href="/StyleGuide"]')).toHaveCount(0);
    });

    for (const viewport of VIEWPORTS) {
        for (const scheme of COLOR_SCHEMES) {
            test(`Style guide has no horizontal overflow at ${viewport.width}px in ${scheme} mode`, async ({page}) => {
                await page.setViewportSize({width: viewport.width, height: viewport.height});
                await page.emulateMedia({colorScheme: scheme});
                await page.goto(STYLE_GUIDE, {waitUntil: "networkidle"});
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

for (const viewport of [VIEWPORTS[3], VIEWPORTS[1]]) {
    test.describe(`Style guide accessibility (${viewport.width}x${viewport.height})`, () => {
        test.use({viewport: {width: viewport.width, height: viewport.height}});

        for (const scheme of COLOR_SCHEMES) {
            test(`/StyleGuide has zero WCAG 2.0/2.1 A/AA violations in ${scheme} mode`, async ({page}) => {
                await page.emulateMedia({colorScheme: scheme});
                await page.goto(STYLE_GUIDE, {waitUntil: "networkidle"});
                await expectTheme(page, scheme);

                const results = await new AxeBuilder({page}).withTags(WCAG_TAGS).analyze();
                expect(results.violations).toEqual([]);
            });
        }
    });
}
