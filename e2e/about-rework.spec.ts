import AxeBuilder from "@axe-core/playwright";
import {expect, test} from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];
const SCHEMES = ["light", "dark"] as const;
const WIDTHS = [
    {width: 320, height: 720},
    {width: 375, height: 812},
    {width: 768, height: 1024},
    {width: 1024, height: 900},
    {width: 1440, height: 900},
] as const;

test.describe("About page rework (#393)", () => {
    for (const scheme of SCHEMES) {
        for (const vp of WIDTHS) {
            test.describe(`/AboutMe at ${vp.width}px in ${scheme} mode`, () => {
                test.use({viewport: {width: vp.width, height: vp.height}});

                test(`has no horizontal overflow at ${vp.width}px in ${scheme} mode`, async ({page}) => {
                    await page.emulateMedia({colorScheme: scheme});
                    await page.goto("/AboutMe", {waitUntil: "networkidle"});
                    const size = await page.evaluate(() => ({
                        scrollWidth: document.documentElement.scrollWidth,
                        clientWidth: document.documentElement.clientWidth,
                    }));
                    expect(size.scrollWidth).toBeLessThanOrEqual(size.clientWidth);
                });

                test(`has zero WCAG 2.0/2.1 A/AA violations at ${vp.width}px in ${scheme} mode`, async ({page}) => {
                    await page.emulateMedia({colorScheme: scheme});
                    await page.goto("/AboutMe", {waitUntil: "networkidle"});
                    const results = await new AxeBuilder({page}).withTags(WCAG_TAGS).analyze();
                    expect(results.violations).toEqual([]);
                });

                test(`keeps action labels on one line at ${vp.width}px in ${scheme} mode`, async ({page}) => {
                    await page.emulateMedia({colorScheme: scheme});
                    await page.goto("/AboutMe", {waitUntil: "networkidle"});
                    const resume = page.locator("#AboutMeSection").getByText("Download Resume");
                    const lines = await resume.evaluate((el) => {
                        const range = document.createRange();
                        range.selectNodeContents(el);
                        return range.getClientRects().length;
                    });
                    expect(lines).toBe(1);
                });
            });
        }
    }

    test("has a single h1 and no skipped heading levels", async ({page}) => {
        await page.goto("/AboutMe", {waitUntil: "networkidle"});
        const levels = await page.locator("main h1, main h2, main h3, main h4, main h5, main h6")
            .evaluateAll((els) => els.map((el) => Number(el.tagName[1])));
        const skipped = levels.some((level, i) => i > 0 && level > levels[i - 1] + 1);
        expect([levels.filter((l) => l === 1).length, skipped]).toEqual([1, false]);
    });

    test("omits the optional highlights and focus bands by default", async ({page}) => {
        await page.goto("/AboutMe", {waitUntil: "networkidle"});
        await expect(page.getByRole("heading", {name: "What I focus on"})).toHaveCount(0);
    });

    test("shows exactly one primary action", async ({page}) => {
        await page.goto("/AboutMe", {waitUntil: "networkidle"});
        await expect(page.locator("#AboutMeSection [data-variant='primary']")).toHaveCount(1);
    });

    test("orders keyboard focus portrait-free bio, skills, then actions", async ({page}) => {
        await page.goto("/AboutMe", {waitUntil: "networkidle"});
        const focusable = page.locator("#AboutMeSection a[href], #AboutMeSection button, #AboutMeSection [tabindex]:not([tabindex='-1'])");
        const labels = await focusable.evaluateAll((els) => els.map((el) => el.textContent?.trim()));
        expect(labels).toEqual(["Download Resume", "Contact", "See experience →"]);
    });

    test("loads without console or hydration errors", async ({page}) => {
        const errors: string[] = [];
        page.on("console", (msg) => {
            if (msg.type() === "error") errors.push(msg.text());
        });
        page.on("pageerror", (err) => errors.push(err.message));
        await page.goto("/AboutMe", {waitUntil: "networkidle"});
        expect(errors).toEqual([]);
    });
});
