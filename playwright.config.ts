import {defineConfig, devices} from "@playwright/test";

const PORT = Number(process.env.PLAYWRIGHT_PORT || 3100);
const BASE_URL = `http://127.0.0.1:${PORT}`;

/**
 * End-to-end and accessibility test configuration.
 *
 * Builds and serves the production Next.js bundle with a deterministic dummy
 * Web3Forms key so the Contact form exercises its fetch path against mocked
 * routes without ever issuing live outbound requests.
 */
export default defineConfig({
    testDir: "./e2e",
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    workers: process.env.CI ? 2 : undefined,
    reporter: [["list"], ["html", {open: "never"}]],
    use: {
        baseURL: BASE_URL,
        trace: "on-first-retry",
    },
    projects: [
        {
            name: "chromium",
            use: {
                ...devices["Desktop Chrome"],
                viewport: {width: 1440, height: 900},
            },
        },
    ],
    webServer: {
        command: `npm run build && npm run start -- --hostname 127.0.0.1 --port ${PORT}`,
        url: BASE_URL,
        reuseExistingServer: !process.env.CI,
        timeout: 180_000,
        env: {
            NEXT_PUBLIC_CONTACT_FORM_EMAIL_KEY:
                process.env.NEXT_PUBLIC_CONTACT_FORM_EMAIL_KEY || "e2e-test-access-key",
        },
    },
});
