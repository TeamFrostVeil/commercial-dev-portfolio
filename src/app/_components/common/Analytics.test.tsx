import React from "react";
import {render} from "@testing-library/react";
import type {IAnalyticsConfig} from "@/app/_models/siteConfig";
import Analytics from "./Analytics";

// Render next/script as a plain <script> so each test sees exactly the tags its own render produced.
jest.mock("next/script", () => ({
    __esModule: true,
    default: ({children, strategy, ...props}: React.ScriptHTMLAttributes<HTMLScriptElement> & {strategy?: string}) => (
        <script data-nscript={strategy} {...props}>{children}</script>
    ),
}));

const cfg = (provider: string, id: string, scriptUrl?: string): IAnalyticsConfig =>
    ({provider, id, scriptUrl}) as IAnalyticsConfig;

const renderAnalytics = (config?: IAnalyticsConfig) => render(<Analytics {...(config ? {config} : {})}/>);

const scripts = () => Array.from(document.querySelectorAll("script"));
const bySrc = (src: string) => document.querySelector('script[src="' + src + '"]');

describe("Analytics", () => {
    it("Given_TheDefaultSiteConfig_When_Rendered_Then_NoScriptTagsAreAdded", () => {
        renderAnalytics();

        expect(scripts()).toHaveLength(0);
    });

    it("Given_AnEmptyProvider_When_Rendered_Then_NothingIsRendered", () => {
        const {container} = renderAnalytics(cfg("", ""));

        expect(container).toBeEmptyDOMElement();
    });

    it("Given_PlausibleWithADomain_When_Rendered_Then_TheScriptHasTheDataDomain", () => {
        renderAnalytics(cfg("plausible", "example.com"));

        expect(bySrc("https://plausible.io/js/script.js")).toHaveAttribute("data-domain", "example.com");
    });

    it("Given_PlausibleWithACustomScriptUrl_When_Rendered_Then_TheCustomScriptIsLoaded", () => {
        renderAnalytics(cfg("plausible", "example.com", "https://stats.example.com/js/script.js"));

        expect(bySrc("https://stats.example.com/js/script.js")).toHaveAttribute("data-domain", "example.com");
    });

    it("Given_UmamiWithAWebsiteId_When_Rendered_Then_TheScriptHasTheDataWebsiteId", () => {
        renderAnalytics(cfg("umami", "94db1cb1-74f4-4a40-ad6c-962362670409"));

        expect(bySrc("https://cloud.umami.is/script.js")).toHaveAttribute("data-website-id", "94db1cb1-74f4-4a40-ad6c-962362670409");
    });

    it("Given_UmamiWithACustomScriptUrl_When_Rendered_Then_TheCustomScriptIsLoaded", () => {
        renderAnalytics(cfg("umami", "94db1cb1-74f4-4a40-ad6c-962362670409", "https://umami.example.com/script.js"));

        expect(bySrc("https://umami.example.com/script.js")).toHaveAttribute("data-website-id", "94db1cb1-74f4-4a40-ad6c-962362670409");
    });

    it("Given_Ga4WithAMeasurementId_When_Rendered_Then_TheGtagLoaderScriptIsAdded", () => {
        renderAnalytics(cfg("ga4", "G-ABC1234XYZ"));

        expect(bySrc("https://www.googletagmanager.com/gtag/js?id=G-ABC1234XYZ")).not.toBeNull();
    });

    it("Given_Ga4WithAMeasurementId_When_Rendered_Then_TheInitScriptConfiguresThatId", () => {
        renderAnalytics(cfg("ga4", "G-ABC1234XYZ"));

        expect(document.querySelector('script[id="ga4-init"]')?.innerHTML).toContain("gtag('config', 'G-ABC1234XYZ');");
    });

    const invalid: [string, IAnalyticsConfig][] = [
        ["a blank Plausible domain", cfg("plausible", "")],
        ["a malformed Plausible domain", cfg("plausible", "https://example.com")],
        ["a malformed Umami ID", cfg("umami", '"><script>alert(1)<\/script>')],
        ["a malformed GA4 ID", cfg("ga4", "G-ABC');alert(1);('")],
        ["a javascript: Plausible scriptUrl", cfg("plausible", "example.com", "javascript:alert(1)")],
        ["an http: Umami scriptUrl", cfg("umami", "94db1cb1-74f4-4a40-ad6c-962362670409", "http://umami.example.com/script.js")],
    ];
    invalid.forEach(([label, config]) => {
        it("Given_" + label.replace(/[^A-Za-z0-9]+/g, "_") + "_When_Rendered_Then_NoScriptTagsAreAdded", () => {
            renderAnalytics(config);

            expect(scripts()).toHaveLength(0);
        });
    });

    it("Given_AnUnsafeScriptUrl_When_Rendered_Then_NoErrorIsThrown", () => {
        expect(() => renderAnalytics(cfg("plausible", "example.com", "javascript:alert(1)"))).not.toThrow();
    });
});
