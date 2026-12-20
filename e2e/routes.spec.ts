import {expect, test} from "@playwright/test";

const ENABLED_ROUTES = [
    {path: "/", description: "Home"},
    {path: "/AboutMe", description: "About"},
    {path: "/Experience", description: "Experience"},
    {path: "/Projects", description: "Projects"},
    {path: "/Contact", description: "Contact"},
] as const;

const NOT_FOUND_ROUTES = [
    {path: "/does-not-exist", description: "Unknown route"},
    {path: "/Articles", description: "Disabled Articles section"},
] as const;

test.describe("Enabled routes", () => {
    for (const route of ENABLED_ROUTES) {
        test(`${route.description} (${route.path}) returns HTTP 200 and renders main content`, async ({page}) => {
            const pageErrors: Error[] = [];
            page.on("pageerror", (error) => pageErrors.push(error));

            const response = await page.goto(route.path, {waitUntil: "networkidle"});
            expect(response?.status()).toBe(200);

            await expect(page.locator("main")).toBeVisible();
            const heading = page.locator("h1").first();
            await expect(heading).toBeVisible();
            await expect(heading).not.toHaveText("");
            expect(pageErrors).toEqual([]);
        });
    }
});

test.describe("404 routes", () => {
    for (const route of NOT_FOUND_ROUTES) {
        test(`${route.description} (${route.path}) returns HTTP 404 with custom not-found content`, async ({page}) => {
            const response = await page.goto(route.path, {waitUntil: "networkidle"});
            expect(response?.status()).toBe(404);

            await expect(page.getByRole("heading", {level: 1, name: "404"})).toBeVisible();
            await expect(page.getByText("This page doesn't exist or has moved.")).toBeVisible();
            await expect(page.getByRole("link", {name: "Back to home"})).toHaveAttribute("href", "/");
        });
    }
});
