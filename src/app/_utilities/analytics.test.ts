import type {IAnalyticsConfig} from "@/app/_models/siteConfig";
import {isSafeHttpsUrl, resolveAnalyticsScripts} from "./analytics";

const cfg = (provider: string, id: string, scriptUrl?: string): IAnalyticsConfig =>
    ({provider, id, scriptUrl}) as IAnalyticsConfig;

describe("resolveAnalyticsScripts", () => {
    describe("off by default", () => {
        it("Given_TheDefaultConfig_When_Resolved_Then_NoScriptsAreReturned", () => {
            expect(resolveAnalyticsScripts({provider: "", id: ""})).toEqual([]);
        });

        it("Given_AnEmptyProviderWithAnId_When_Resolved_Then_NoScriptsAreReturned", () => {
            expect(resolveAnalyticsScripts(cfg("", "example.com"))).toEqual([]);
        });

        it("Given_AnUnknownProvider_When_Resolved_Then_NoScriptsAreReturned", () => {
            expect(resolveAnalyticsScripts(cfg("matomo", "example.com"))).toEqual([]);
        });

        it("Given_NoConfig_When_Resolved_Then_NoScriptsAreReturned", () => {
            expect(resolveAnalyticsScripts(undefined)).toEqual([]);
        });

        it("Given_ANonStringId_When_Resolved_Then_NoScriptsAreReturned", () => {
            expect(resolveAnalyticsScripts({provider: "ga4", id: 42} as unknown as IAnalyticsConfig)).toEqual([]);
        });
    });

    describe("plausible", () => {
        it("Given_PlausibleWithADomain_When_Resolved_Then_TheDefaultPlausibleScriptIsUsed", () => {
            expect(resolveAnalyticsScripts(cfg("plausible", "example.com"))).toEqual([
                {id: "plausible-src", src: "https://plausible.io/js/script.js", attributes: {"data-domain": "example.com"}},
            ]);
        });

        it("Given_PlausibleWithASubdomain_When_Resolved_Then_TheDomainIsAccepted", () => {
            expect(resolveAnalyticsScripts(cfg("plausible", "www.my-site.co.uk"))[0].attributes).toEqual({
                "data-domain": "www.my-site.co.uk",
            });
        });

        it("Given_PlausibleWithACustomHttpsScriptUrl_When_Resolved_Then_TheCustomUrlIsUsed", () => {
            expect(resolveAnalyticsScripts(cfg("plausible", "example.com", "https://stats.example.com/js/script.js"))[0].src)
                .toBe("https://stats.example.com/js/script.js");
        });

        it("Given_PlausibleWithAnEmptyScriptUrl_When_Resolved_Then_TheDefaultPlausibleScriptIsUsed", () => {
            expect(resolveAnalyticsScripts(cfg("plausible", "example.com", ""))[0].src).toBe("https://plausible.io/js/script.js");
        });

        const badDomains = ["", "   ", "https://example.com", "example.com/path", "exa mple.com", "localhost", 'a.com" onload="alert(1)', "<script>"];
        badDomains.forEach((domain) => {
            it("Given_PlausibleWithDomain_" + JSON.stringify(domain) + "_When_Resolved_Then_NoScriptsAreReturned", () => {
                expect(resolveAnalyticsScripts(cfg("plausible", domain))).toEqual([]);
            });
        });
    });

    describe("umami", () => {
        it("Given_UmamiWithAUuid_When_Resolved_Then_TheDefaultUmamiScriptIsUsed", () => {
            expect(resolveAnalyticsScripts(cfg("umami", "94db1cb1-74f4-4a40-ad6c-962362670409"))).toEqual([
                {
                    id: "umami-src",
                    src: "https://cloud.umami.is/script.js",
                    attributes: {"data-website-id": "94db1cb1-74f4-4a40-ad6c-962362670409"},
                },
            ]);
        });

        it("Given_UmamiWithACustomHttpsScriptUrl_When_Resolved_Then_TheCustomUrlIsUsed", () => {
            expect(resolveAnalyticsScripts(cfg("umami", "94db1cb1-74f4-4a40-ad6c-962362670409", "https://umami.example.com/script.js"))[0].src)
                .toBe("https://umami.example.com/script.js");
        });

        const badIds = ["", "  ", 'abc" onload="x', "id with spaces", "../etc", "a/b"];
        badIds.forEach((id) => {
            it("Given_UmamiWithId_" + JSON.stringify(id) + "_When_Resolved_Then_NoScriptsAreReturned", () => {
                expect(resolveAnalyticsScripts(cfg("umami", id))).toEqual([]);
            });
        });
    });

    describe("ga4", () => {
        it("Given_Ga4WithAMeasurementId_When_Resolved_Then_TheGtagLoaderScriptIsReturned", () => {
            expect(resolveAnalyticsScripts(cfg("ga4", "G-ABC1234XYZ"))[0]).toEqual({
                id: "ga4-src",
                src: "https://www.googletagmanager.com/gtag/js?id=G-ABC1234XYZ",
            });
        });

        it("Given_Ga4WithAMeasurementId_When_Resolved_Then_TheInitScriptConfiguresThatId", () => {
            expect(resolveAnalyticsScripts(cfg("ga4", "G-ABC1234XYZ"))[1].inline).toContain("gtag('config', 'G-ABC1234XYZ');");
        });

        it("Given_Ga4WithAMeasurementId_When_Resolved_Then_TwoScriptsAreReturned", () => {
            expect(resolveAnalyticsScripts(cfg("ga4", "G-ABC1234XYZ"))).toHaveLength(2);
        });

        const badIds = ["", "UA-12345-1", "G-AB", "G-ABC 123", "G-ABC');alert(1);('", "G-ABC/123", "<script>", "G-" + "A".repeat(21)];
        badIds.forEach((id) => {
            it("Given_Ga4WithId_" + JSON.stringify(id) + "_When_Resolved_Then_NoScriptsAreReturned", () => {
                expect(resolveAnalyticsScripts(cfg("ga4", id))).toEqual([]);
            });
        });
    });

    describe("custom scriptUrl", () => {
        const unsafe = [
            "javascript:alert(1)",
            "http://stats.example.com/js/script.js",
            "not a url",
            "https://",
            "//stats.example.com/js.js",
            'https://x.com/a.js" onload="alert(1)',
            "https://user:pass@stats.example.com/js.js",
            "data:text/javascript,alert(1)",
            "https://[bad",
            "https://example.com:99999/script.js",
            "https://:80/script.js",
        ];
        (["plausible", "umami"] as const).forEach((provider) => {
            const id = provider === "plausible" ? "example.com" : "94db1cb1-74f4-4a40-ad6c-962362670409";
            unsafe.forEach((url) => {
                it("Given_" + provider + "_WithScriptUrl_" + JSON.stringify(url) + "_When_Resolved_Then_NoScriptsAreReturned", () => {
                    expect(resolveAnalyticsScripts(cfg(provider, id, url))).toEqual([]);
                });
            });
        });

        it("Given_ANonStringScriptUrl_When_Checked_Then_ItIsNotSafe", () => {
            expect(isSafeHttpsUrl(5)).toBe(false);
        });

        it("Given_AValidHttpsScriptUrl_When_Checked_Then_ItIsSafe", () => {
            expect(isSafeHttpsUrl("https://stats.example.com/js/script.js")).toBe(true);
        });
    });
});
