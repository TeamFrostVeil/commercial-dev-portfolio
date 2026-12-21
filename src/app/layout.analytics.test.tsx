jest.mock("./_styles/globals.css", () => ({}));
import React from "react";
import {render} from "@testing-library/react";
import RootLayout from "./layout";

jest.mock("next/font/google", () => ({
    Inter: () => ({variable: "--font-inter", className: "inter"}),
}));

jest.mock("./_components/ui/ThemeProviders", () => ({
    __esModule: true,
    default: ({children}: { children: React.ReactNode }) => <>{children}</>,
}));

jest.mock("./_components/ui/Header", () => ({
    __esModule: true,
    default: () => <header><span>Logo</span></header>,
}));

jest.mock("./_components/ui/Footer", () => ({
    __esModule: true,
    default: () => <footer>Footer</footer>,
}));

// The real <Analytics /> is rendered here; only JSON-LD is mocked so any <script> found comes from analytics.
jest.mock("./_components/common/JsonLd", () => ({
    __esModule: true,
    default: () => null,
}));

describe("RootLayout analytics", () => {
    it("Given_TheDefaultSiteConfig_When_TheRootLayoutIsRendered_Then_NoAnalyticsScriptTagsAreAdded", () => {
        render(
            <RootLayout>
                <main id="main-content">Page</main>
            </RootLayout>,
            {container: document.body},
        );

        expect(document.querySelectorAll("script")).toHaveLength(0);
    });
});
