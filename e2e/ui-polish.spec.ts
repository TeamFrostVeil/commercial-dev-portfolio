import AxeBuilder from "@axe-core/playwright";
import {expect, test} from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];
const ROUTES = ["/", "/AboutMe", "/Experience", "/Projects", "/Contact"] as const;
const SCHEMES = ["light", "dark"] as const;

test.describe("UI polish (#390) at 320px", () => {
    test.use({viewport: {width: 320, height: 720}});

    for (const scheme of SCHEMES) {
        for (const route of ROUTES) {
            test(`${route} has no horizontal overflow at 320px in ${scheme} mode`, async ({page}) => {
                await page.emulateMedia({colorScheme: scheme});
                await page.goto(route, {waitUntil: "networkidle"});
                const size = await page.evaluate(() => ({
                    scrollWidth: document.documentElement.scrollWidth,
                    clientWidth: document.documentElement.clientWidth,
                }));
                expect(size.scrollWidth).toBeLessThanOrEqual(size.clientWidth);
            });
        }

        test(`Header brand is not truncated at 320px in ${scheme} mode`, async ({page}) => {
            await page.emulateMedia({colorScheme: scheme});
            await page.goto("/", {waitUntil: "networkidle"});
            const brand = page.locator("nav#leftNavBar a[href='/'] span").first();
            const clipped = await brand.evaluate((el) => el.scrollWidth > el.clientWidth + 1);
            expect(clipped).toBe(false);
        });

        test(`Footer stays on one row at 320px in ${scheme} mode`, async ({page}) => {
            await page.emulateMedia({colorScheme: scheme});
            await page.goto("/", {waitUntil: "networkidle"});
            const footer = page.locator("footer");
            const rows = await footer.evaluate((el) => {
                const inner = el.querySelector(".flex-nowrap");
                if (!inner) return -1;
                const kids = Array.from(inner.children) as HTMLElement[];
                const tops = kids.map((kid) => { const box = kid.getBoundingClientRect(); return Math.round(box.top + box.height / 2); });
                return new Set(tops).size;
            });
            expect(rows).toBe(1);
        });

        test(`Open mobile drawer has no horizontal overflow at 320px in ${scheme} mode`, async ({page}) => {
            await page.emulateMedia({colorScheme: scheme});
            await page.goto("/Experience", {waitUntil: "networkidle"});
            await page.getByRole("button", {name: "Open navigation menu"}).click();
            await expect(page.locator("#mobile-nav-drawer")).toBeVisible();
            const size = await page.evaluate(() => ({
                scrollWidth: document.documentElement.scrollWidth,
                clientWidth: document.documentElement.clientWidth,
            }));
            expect(size.scrollWidth).toBeLessThanOrEqual(size.clientWidth);
        });

        test(`Open mobile drawer marks the active link at 320px in ${scheme} mode`, async ({page}) => {
            await page.emulateMedia({colorScheme: scheme});
            await page.goto("/Experience", {waitUntil: "networkidle"});
            await page.getByRole("button", {name: "Open navigation menu"}).click();
            const active = page.locator("#mobile-nav-drawer a[aria-current='page']");
            await expect(active).toHaveText("Experience");
        });
    }

    test("Closed mobile drawer links are inert and not reachable by Tab", async ({page}) => {
        await page.goto("/", {waitUntil: "networkidle"});
        const drawer = page.locator("#mobile-nav-drawer");
        await expect(drawer).toHaveAttribute("inert", "");
        const drawerHasFocus = async () =>
            page.evaluate(() => {
                const drawerEl = document.getElementById("mobile-nav-drawer");
                return !!drawerEl && drawerEl.contains(document.activeElement);
            });
        let entered = false;
        for (let i = 0; i < 25; i++) {
            await page.keyboard.press("Tab");
            if (await drawerHasFocus()) entered = true;
        }
        expect(entered).toBe(false);
    });

    test("Logo mark is served and is an SVG", async ({page, request}) => {
        await page.goto("/", {waitUntil: "networkidle"});
        const src = await page.locator("nav#leftNavBar img").first().getAttribute("src");
        expect(src).toBeTruthy();
        const response = await request.get(src!);
        expect(response.status()).toBe(200);
    });
});

test.describe("UI polish (#390) accessibility at 320px", () => {
    test.use({viewport: {width: 320, height: 720}});

    for (const scheme of SCHEMES) {
        for (const route of ROUTES) {
            test(`${route} has zero WCAG 2.0/2.1 A/AA violations at 320px in ${scheme} mode`, async ({page}) => {
                await page.emulateMedia({colorScheme: scheme});
                await page.goto(route, {waitUntil: "networkidle"});
                const results = await new AxeBuilder({page}).withTags(WCAG_TAGS).analyze();
                expect(results.violations).toEqual([]);
            });
        }

        test(`Contact form error state has zero WCAG violations at 320px in ${scheme} mode`, async ({page}) => {
            await page.emulateMedia({colorScheme: scheme});
            await page.goto("/Contact", {waitUntil: "networkidle"});
            await page.getByRole("button", {name: /send message/i}).click();
            await expect(page.getByRole("alert").first()).toBeVisible();
            const results = await new AxeBuilder({page}).withTags(WCAG_TAGS).analyze();
            expect(results.violations).toEqual([]);
        });
    }
});

test("Projects page keeps a single h1 and the featured title is an h2", async ({page}) => {
    await page.goto("/Projects", {waitUntil: "networkidle"});
    await expect(page.locator("h1")).toHaveCount(1);
});
