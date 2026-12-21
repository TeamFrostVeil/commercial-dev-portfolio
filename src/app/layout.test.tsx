jest.mock("./_styles/globals.css", () => ({}));
import React from "react";
import {render, screen} from "@testing-library/react";
import RootLayout from "./layout";
import {siteConfig} from "@/site.config";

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

jest.mock("./_components/common/JsonLd", () => ({
    __esModule: true,
    default: () => null,
}));

jest.mock("./_components/common/Analytics", () => ({
    __esModule: true,
    default: () => <div data-testid="analytics-slot"/>,
}));

// React hoists <html> and <body> onto the document, so render into the real document body.
const renderLayout = () =>
    render(
        <RootLayout>
            <main id="main-content" tabIndex={-1}>Page</main>
        </RootLayout>,
        {container: document.body},
    );

describe("RootLayout", () => {
    const originalLang = siteConfig.site.lang;

    afterEach(() => {
        siteConfig.site.lang = originalLang;
    });

    it("Given_TheRootLayout_When_Rendered_Then_TheSkipLinkTargetsMainContent", () => {
        renderLayout();

        expect(screen.getByRole("link", {name: siteConfig.copy.skipToMainContent})).toHaveAttribute(
            "href",
            "#main-content",
        );
    });

    it("Given_TheRootLayout_When_Rendered_Then_TheSkipLinkIsTheFirstFocusableElement", () => {
        renderLayout();

        expect(document.body.querySelector("a[href], button, input, select, textarea, [tabindex]")).toBe(
            screen.getByRole("link", {name: siteConfig.copy.skipToMainContent}),
        );
    });

    it("Given_TheRootLayout_When_Rendered_Then_TheAnalyticsSlotIsMounted", () => {
        renderLayout();

        expect(screen.getByTestId("analytics-slot")).toBeInTheDocument();
    });

    it("Given_ValidConfiguredLang_When_Rendered_Then_HtmlElementUsesConfiguredLang", () => {
        siteConfig.site.lang = "fr-CA";
        renderLayout();

        expect(document.documentElement).toHaveAttribute("lang", "fr-CA");
    });

    it("Given_InvalidConfiguredLang_When_Rendered_Then_HtmlElementFallsBackToEn", () => {
        siteConfig.site.lang = "   ";
        renderLayout();

        expect(document.documentElement).toHaveAttribute("lang", "en");
    });
});
