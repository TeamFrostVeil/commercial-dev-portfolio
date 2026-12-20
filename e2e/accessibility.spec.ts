import AxeBuilder from "@axe-core/playwright";
import {expect, Page, test} from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];
const ENABLED_ROUTES = ["/", "/AboutMe", "/Experience", "/Projects", "/Contact"] as const;
const COLOR_SCHEMES = ["light", "dark"] as const;

async function applyColorScheme(page: Page, scheme: "light" | "dark"): Promise<void> {
    await page.emulateMedia({colorScheme: scheme});
}

async function assertThemeApplied(page: Page, scheme: "light" | "dark"): Promise<void> {
    const html = page.locator("html");
    if (scheme === "dark") {
        await expect(html).toHaveClass(/\bdark\b/);
    } else {
        await expect(html).not.toHaveClass(/\bdark\b/);
    }
}

async function expectNoAxeViolations(page: Page): Promise<void> {
    const results = await new AxeBuilder({page}).withTags(WCAG_TAGS).analyze();
    expect(results.violations).toEqual([]);
}

test.describe("Desktop accessibility (1440x900)", () => {
    test.use({viewport: {width: 1440, height: 900}});

    for (const scheme of COLOR_SCHEMES) {
        for (const route of ENABLED_ROUTES) {
            test(`${route} has zero WCAG 2.0/2.1 A/AA violations in ${scheme} mode`, async ({page}) => {
                await applyColorScheme(page, scheme);
                await page.goto(route, {waitUntil: "networkidle"});
                await assertThemeApplied(page, scheme);
                await expectNoAxeViolations(page);
            });
        }
    }
});

test.describe("Mobile accessibility (375x812)", () => {
    test.use({viewport: {width: 375, height: 812}});

    for (const scheme of COLOR_SCHEMES) {
        for (const route of ENABLED_ROUTES) {
            test(`${route} has zero WCAG 2.0/2.1 A/AA violations in ${scheme} mode`, async ({page}) => {
                await applyColorScheme(page, scheme);
                await page.goto(route, {waitUntil: "networkidle"});
                await assertThemeApplied(page, scheme);
                await expectNoAxeViolations(page);
            });
        }

        test(`Open mobile navigation drawer has zero WCAG 2.0/2.1 A/AA violations in ${scheme} mode`, async ({page}) => {
            await applyColorScheme(page, scheme);
            await page.goto("/", {waitUntil: "networkidle"});
            await assertThemeApplied(page, scheme);

            await page.getByRole("button", {name: "Open navigation menu"}).click();
            await expect(page.locator("#mobile-nav-drawer")).toBeVisible();
            await expectNoAxeViolations(page);
        });
    }
});
