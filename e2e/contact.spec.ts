import {expect, test} from "@playwright/test";

const WEB3FORMS_PATTERN = "**/api.web3forms.com/**";

test.describe("Contact form", () => {
    test.beforeEach(async ({page}) => {
        // Default guardrail: never allow any live outbound Web3Forms request.
        await page.route(WEB3FORMS_PATTERN, async (route) => {
            await route.abort("blockedbyclient");
        });
    });

    test("Validates empty and malformed fields client-side without calling Web3Forms", async ({page}) => {
        let requestCount = 0;
        await page.route(WEB3FORMS_PATTERN, async (route) => {
            requestCount += 1;
            await route.abort("blockedbyclient");
        });

        await page.goto("/Contact", {waitUntil: "networkidle"});

        const submitButton = page.getByRole("button", {name: "Send Message"});
        await submitButton.click();

        await expect(page.getByText("Name is required")).toBeVisible();
        await expect(page.getByText("Email is required")).toBeVisible();
        await expect(page.getByText("Message is required")).toBeVisible();
        await expect(page.getByLabel("Name")).toBeFocused();
        expect(requestCount).toBe(0);

        await page.getByLabel("Name").fill("A");
        await page.getByLabel("Email").fill("not-an-email");
        await page.getByLabel("Message").fill("Too short");
        await submitButton.click();

        await expect(page.getByText("Name must be at least 2 characters")).toBeVisible();
        await expect(page.getByText("Invalid email address")).toBeVisible();
        await expect(page.getByText("Message must be at least 10 characters")).toBeVisible();
        expect(requestCount).toBe(0);
    });

    test("Submits valid data to mocked Web3Forms, shows success banner, and resets fields", async ({page}) => {
        const capturedPayloads: Record<string, unknown>[] = [];

        await page.route(WEB3FORMS_PATTERN, async (route) => {
            capturedPayloads.push(route.request().postDataJSON() as Record<string, unknown>);
            await route.fulfill({
                status: 200,
                contentType: "application/json",
                body: JSON.stringify({success: true}),
            });
        });

        await page.goto("/Contact", {waitUntil: "networkidle"});

        await page.getByLabel("Name").fill("Jane Doe");
        await page.getByLabel("Email").fill("jane@example.com");
        await page.getByLabel("Message").fill("Hello! Testing the mocked contact form submission.");
        await page.getByRole("button", {name: "Send Message"}).click();

        await expect(
            page.getByText("Thank you! Your message has been sent successfully."),
        ).toBeVisible();

        expect(capturedPayloads).toHaveLength(1);
        const payload = capturedPayloads[0];
        expect(payload).toMatchObject({
            name: "Jane Doe",
            email: "jane@example.com",
            message: "Hello! Testing the mocked contact form submission.",
        });
        expect(typeof payload.access_key).toBe("string");
        expect((payload.access_key as string).length).toBeGreaterThan(0);

        await expect(page.getByLabel("Name")).toHaveValue("");
        await expect(page.getByLabel("Email")).toHaveValue("");
        await expect(page.getByLabel("Message")).toHaveValue("");
    });

    test("Shows generic failure message when mocked Web3Forms returns HTTP 500", async ({page}) => {
        await page.route(WEB3FORMS_PATTERN, async (route) => {
            await route.fulfill({
                status: 500,
                contentType: "application/json",
                body: JSON.stringify({success: false, message: "Internal Server Error"}),
            });
        });

        await page.goto("/Contact", {waitUntil: "networkidle"});

        await page.getByLabel("Name").fill("Jane Doe");
        await page.getByLabel("Email").fill("jane@example.com");
        await page.getByLabel("Message").fill("Hello! Testing the mocked HTTP 500 failure path.");
        await page.getByRole("button", {name: "Send Message"}).click();

        await expect(
            page.getByText("Failed to send message. Please try again later."),
        ).toBeVisible();
    });

    test("Shows provider rejection message when mocked Web3Forms returns success: false", async ({page}) => {
        await page.route(WEB3FORMS_PATTERN, async (route) => {
            await route.fulfill({
                status: 200,
                contentType: "application/json",
                body: JSON.stringify({success: false, message: "Rate limit exceeded"}),
            });
        });

        await page.goto("/Contact", {waitUntil: "networkidle"});

        await page.getByLabel("Name").fill("Jane Doe");
        await page.getByLabel("Email").fill("jane@example.com");
        await page.getByLabel("Message").fill("Hello! Testing the mocked provider rejection path.");
        await page.getByRole("button", {name: "Send Message"}).click();

        await expect(page.getByText("Rate limit exceeded")).toBeVisible();
    });
});
