import AxeBuilder from "@axe-core/playwright";
import {expect, test, type Page} from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];
const SCHEMES = ["light", "dark"] as const;
const WIDTHS = [
    {width: 320, height: 720},
    {width: 375, height: 812},
    {width: 430, height: 932},
    {width: 768, height: 1024},
    {width: 1024, height: 900},
    {width: 1440, height: 900},
] as const;
const WEB3FORMS_PATTERN = "**/api.web3forms.com/**";

type Rgb = [number, number, number];

const blend = (top: Rgb, alpha: number, bottom: Rgb): Rgb =>
    top.map((channel, i) => channel * alpha + bottom[i] * (1 - alpha)) as Rgb;

const luminance = ([r, g, b]: Rgb): number => {
    const linear = [r, g, b].map((c) => {
        const s = c / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
};

const contrast = (a: Rgb, b: Rgb): number => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
};

/** Effective background behind an element, compositing translucent ancestors over white. */
const backgroundBehind = async (page: Page, selector: string): Promise<Rgb> =>
    page.locator(selector).evaluate((el) => {
        const parse = (value: string) => {
            const canvas = document.createElement("canvas");
            canvas.width = 1;
            canvas.height = 1;
            const ctx = canvas.getContext("2d", {willReadFrequently: true})!;
            ctx.clearRect(0, 0, 1, 1);
            ctx.fillStyle = value;
            ctx.fillRect(0, 0, 1, 1);
            const [r, g, b, a] = Array.from(ctx.getImageData(0, 0, 1, 1).data);
            return {rgb: [r, g, b] as [number, number, number], alpha: a / 255};
        };
        const layers: string[] = [];
        let node: HTMLElement | null = el.parentElement;
        while (node) {
            layers.push(getComputedStyle(node).backgroundColor);
            node = node.parentElement;
        }
        let result = [255, 255, 255];
        for (let i = layers.length - 1; i >= 0; i--) {
            const {rgb, alpha} = parse(layers[i]);
            result = rgb.map((c, j) => c * alpha + result[j] * (1 - alpha));
        }
        return result as [number, number, number];
    });

const resumeColors = async (page: Page) =>
    page.getByRole("link", {name: "Download Resume"}).evaluate((el) => {
        const parse = (value: string) => {
            const canvas = document.createElement("canvas");
            canvas.width = 1;
            canvas.height = 1;
            const ctx = canvas.getContext("2d", {willReadFrequently: true})!;
            ctx.clearRect(0, 0, 1, 1);
            ctx.fillStyle = value;
            ctx.fillRect(0, 0, 1, 1);
            const [r, g, b, a] = Array.from(ctx.getImageData(0, 0, 1, 1).data);
            return {rgb: [r, g, b] as [number, number, number], alpha: a / 255};
        };
        const style = getComputedStyle(el);
        return {color: parse(style.color), border: parse(style.borderTopColor), background: parse(style.backgroundColor)};
    });

const resumeContrast = async (page: Page) => {
    const behind = await backgroundBehind(page, 'a[download]');
    const colors = await resumeColors(page);
    const bg = colors.background;
    const surface = bg.alpha > 0 ? blend(bg.rgb, bg.alpha, behind) : behind;
    const border = colors.border;
    const text = colors.color;
    return {
        border: contrast(blend(border.rgb, border.alpha, surface), surface),
        text: contrast(blend(text.rgb, text.alpha, surface), surface),
    };
};

const gapBelowSocials = async (page: Page): Promise<number> =>
    page.evaluate(() => {
        const resume = document.querySelector("a[download]") as HTMLElement;
        const column = resume.parentElement!.parentElement!;
        const socials = Array.from(column.querySelectorAll("a, li")).filter((el) => el !== resume);
        const lastBottom = Math.max(...socials.map((el) => el.getBoundingClientRect().bottom));
        return Math.round(resume.getBoundingClientRect().top - lastBottom);
    });

test.describe("Contact CTA hierarchy and spacing (#391)", () => {
    test.beforeEach(async ({page}) => {
        // Never allow live outbound Web3Forms requests.
        await page.route(WEB3FORMS_PATTERN, async (route) => {
            await route.abort("blockedbyclient");
        });
    });

    test("Download Resume is the secondary variant on /Contact", async ({page}) => {
        await page.goto("/Contact", {waitUntil: "networkidle"});
        await expect(page.getByRole("link", {name: "Download Resume"})).toHaveAttribute("data-variant", "secondary");
    });

    test("Send Message is the only filled primary CTA on /Contact", async ({page}) => {
        await page.goto("/Contact", {waitUntil: "networkidle"});
        const filled = await page.locator("#ContactSection").evaluate((section) => {
            const controls = Array.from(section.querySelectorAll("a, button")) as HTMLElement[];
            return controls
                .filter((el) => {
                    const bg = getComputedStyle(el).backgroundColor;
                    const parts = bg.match(/[\d.]+/g)?.map(Number) ?? [];
                    const alpha = parts.length > 3 ? parts[3] : 1;
                    return alpha > 0.5 && (el.textContent ?? "").trim().length > 0;
                })
                .map((el) => (el.textContent ?? "").trim());
        });
        expect(filled).toEqual(["Send Message"]);
    });

    for (const width of [768, 1024]) {
        test(`Download Resume sits directly under the social links at ${width}px`, async ({page}) => {
            await page.setViewportSize({width, height: 900});
            await page.goto("/Contact", {waitUntil: "networkidle"});
            // gap-6 (24px) plus the social list's own item padding stays well under 48px.
            expect(await gapBelowSocials(page)).toBeLessThanOrEqual(48);
        });
    }

    for (const scheme of SCHEMES) {
        for (const state of ["default", "hover", "focus-visible"] as const) {
            test(`Secondary Download Resume border contrast is at least 3:1 in ${state} state (${scheme})`, async ({page}) => {
                await page.emulateMedia({colorScheme: scheme});
                await page.goto("/Contact", {waitUntil: "networkidle"});
                const resume = page.getByRole("link", {name: "Download Resume"});
                if (state === "hover") await resume.hover();
                if (state === "focus-visible") {
                    await page.keyboard.press("Tab");
                    await resume.focus();
                }
                await page.waitForTimeout(250);
                expect((await resumeContrast(page)).border).toBeGreaterThanOrEqual(3);
            });

            test(`Secondary Download Resume text contrast is at least 4.5:1 in ${state} state (${scheme})`, async ({page}) => {
                await page.emulateMedia({colorScheme: scheme});
                await page.goto("/Contact", {waitUntil: "networkidle"});
                const resume = page.getByRole("link", {name: "Download Resume"});
                if (state === "hover") await resume.hover();
                if (state === "focus-visible") await resume.focus();
                await page.waitForTimeout(250);
                expect((await resumeContrast(page)).text).toBeGreaterThanOrEqual(4.5);
            });
        }

        for (const vp of WIDTHS) {
            test(`/Contact has no horizontal overflow at ${vp.width}px in ${scheme} mode`, async ({page}) => {
                await page.setViewportSize(vp);
                await page.emulateMedia({colorScheme: scheme});
                await page.goto("/Contact", {waitUntil: "networkidle"});
                const size = await page.evaluate(() => ({
                    scrollWidth: document.documentElement.scrollWidth,
                    clientWidth: document.documentElement.clientWidth,
                }));
                expect(size.scrollWidth).toBeLessThanOrEqual(size.clientWidth);
            });

            test(`/Contact has zero WCAG 2.0/2.1 A/AA violations at ${vp.width}px in ${scheme} mode`, async ({page}) => {
                await page.setViewportSize(vp);
                await page.emulateMedia({colorScheme: scheme});
                await page.goto("/Contact", {waitUntil: "networkidle"});
                const results = await new AxeBuilder({page}).withTags(WCAG_TAGS).analyze();
                expect(results.violations).toEqual([]);
            });
        }
    }

    test("/Contact loads with no console or hydration errors", async ({page}) => {
        const errors: string[] = [];
        page.on("console", (message) => {
            if (message.type() === "error") errors.push(message.text());
        });
        page.on("pageerror", (error) => errors.push(error.message));
        await page.goto("/Contact", {waitUntil: "networkidle"});
        await expect(page.getByRole("link", {name: "Download Resume"})).toBeVisible();
        expect(errors).toEqual([]);
    });
});
