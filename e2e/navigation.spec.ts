import {expect, test} from "@playwright/test";

const NAV_ITEMS = [
    {label: "About", path: "/AboutMe"},
    {label: "Experience", path: "/Experience"},
    {label: "Projects", path: "/Projects"},
    {label: "Contact", path: "/Contact"},
] as const;

test.describe("Desktop navigation and theme toggle", () => {
    test.use({viewport: {width: 1440, height: 900}});

    test("Desktop navigation routes to every enabled section and marks the active link", async ({page}) => {
        await page.goto("/", {waitUntil: "networkidle"});

        const nav = page.locator("header nav");
        for (const item of NAV_ITEMS) {
            const link = nav.getByRole("link", {name: item.label, exact: true});
            await expect(link).toBeVisible();
            await link.click();
            await expect(page).toHaveURL(new RegExp(`${item.path}$`));
            await expect(nav.getByRole("link", {name: item.label, exact: true})).toHaveAttribute(
                "aria-current",
                "page",
            );
        }
    });

    test("Theme toggle switches between light and dark mode", async ({page}) => {
        await page.emulateMedia({colorScheme: "light"});
        await page.goto("/", {waitUntil: "networkidle"});

        const html = page.locator("html");
        await expect(html).not.toHaveClass(/\bdark\b/);

        const toDarkButton = page.getByRole("button", {name: "Switch to dark mode"});
        await expect(toDarkButton).toBeVisible();
        await toDarkButton.click();
        await expect(html).toHaveClass(/\bdark\b/);

        const toLightButton = page.getByRole("button", {name: "Switch to light mode"});
        await expect(toLightButton).toBeVisible();
        await toLightButton.click();
        await expect(html).not.toHaveClass(/\bdark\b/);
    });
});

test.describe("Mobile navigation drawer", () => {
    test.use({viewport: {width: 375, height: 812}});

    test("Opens, moves focus into the drawer, traps Tab focus, and restores focus on Escape", async ({page}) => {
        await page.goto("/", {waitUntil: "networkidle"});

        const burger = page.getByRole("button", {name: /^(Open|Close) navigation menu$/});
        const drawer = page.locator("#mobile-nav-drawer");

        await expect(burger).toBeVisible();
        await expect(burger).toHaveAttribute("aria-expanded", "false");
        await expect(drawer).toBeHidden();

        // Open the drawer and verify focus moves to the first link.
        await burger.click();
        await expect(burger).toHaveAttribute("aria-expanded", "true");
        await expect(drawer).toBeVisible();

        const firstLink = drawer.getByRole("link", {name: "About"});
        const lastLink = drawer.getByRole("link", {name: "Contact"});
        await expect(firstLink).toBeFocused();

        // Shift+Tab from first link moves to burger; another Shift+Tab wraps to last link.
        await page.keyboard.press("Shift+Tab");
        await expect(burger).toBeFocused();
        await page.keyboard.press("Shift+Tab");
        await expect(lastLink).toBeFocused();

        // Tab from last link wraps back to burger.
        await page.keyboard.press("Tab");
        await expect(burger).toBeFocused();

        // Escape closes the drawer and returns focus to the toggle button.
        await page.keyboard.press("Escape");
        await expect(burger).toHaveAttribute("aria-expanded", "false");
        await expect(drawer).toBeHidden();
        await expect(burger).toBeFocused();
    });

    test("Clicking a mobile drawer link navigates and closes the drawer", async ({page}) => {
        await page.goto("/", {waitUntil: "networkidle"});

        const burger = page.getByRole("button", {name: /^(Open|Close) navigation menu$/});
        const drawer = page.locator("#mobile-nav-drawer");

        await burger.click();
        await expect(drawer).toBeVisible();

        await drawer.getByRole("link", {name: "Projects"}).click();
        await expect(page).toHaveURL(/\/Projects$/);
        await expect(drawer).toBeHidden();
        await expect(burger).toHaveAttribute("aria-expanded", "false");
    });
});
