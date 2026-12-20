import {siteConfig} from "@/site.config";
import type {ISiteConfig} from "@/app/_models/siteConfig";
import {
    FALLBACK_SITE_URL,
    buildHomeMetadata,
    buildNotFoundMetadata,
    buildPageMetadata,
    buildRootMetadata,
    getDefaultDescription,
    getDefaultTitle,
    getMetadataBase,
    getSiteUrl,
    getSocialImages,
    pageSeo,
} from "./metadata";

const withConfig = (changes: {url?: string; name?: string; title?: string; description?: string; ogImage?: string}): ISiteConfig => ({
    ...siteConfig,
    site: {...siteConfig.site, name: changes.name ?? siteConfig.site.name, url: changes.url ?? siteConfig.site.url},
    seo: {
        title: changes.title ?? siteConfig.seo.title,
        description: changes.description ?? siteConfig.seo.description,
        ogImage: changes.ogImage ?? siteConfig.seo.ogImage,
    },
});

describe("getSiteUrl", () => {
    it("Given_ASiteUrlWithTrailingSlashes_When_Resolved_Then_TheTrailingSlashesAreRemoved", () => {
        expect(getSiteUrl("https://example.com//")).toBe("https://example.com");
    });

    it("Given_AnEmptySiteUrl_When_Resolved_Then_TheLocalFallbackIsUsed", () => {
        expect(getSiteUrl("   ")).toBe(FALLBACK_SITE_URL);
    });

    it("Given_AnInvalidSiteUrl_When_Resolved_Then_TheLocalFallbackIsUsed", () => {
        expect(getSiteUrl("not a url")).toBe(FALLBACK_SITE_URL);
    });
});

describe("getMetadataBase", () => {
    it("Given_AValidSiteUrl_When_Built_Then_TheMetadataBaseIsThatUrl", () => {
        expect(getMetadataBase("https://example.com").href).toBe("https://example.com/");
    });

    it("Given_AnEmptySiteUrl_When_Built_Then_ItDoesNotThrow", () => {
        expect(() => getMetadataBase("")).not.toThrow();
    });

    it("Given_AnInvalidSiteUrl_When_Built_Then_TheMetadataBaseIsTheLocalFallback", () => {
        expect(getMetadataBase("http://").href).toBe(FALLBACK_SITE_URL + "/");
    });
});

describe("getDefaultTitle", () => {
    it("Given_ASeoTitle_When_Read_Then_TheSeoTitleIsUsed", () => {
        expect(getDefaultTitle(withConfig({title: "My Site"}))).toBe("My Site");
    });

    it("Given_ABlankSeoTitle_When_Read_Then_TheSiteNameIsUsed", () => {
        expect(getDefaultTitle(withConfig({title: "  ", name: "Site Name"}))).toBe("Site Name");
    });
});

describe("getDefaultDescription", () => {
    it("Given_ASeoDescription_When_Read_Then_TheSeoDescriptionIsUsed", () => {
        expect(getDefaultDescription(withConfig({description: "About this site"}))).toBe("About this site");
    });

    it("Given_ABlankSeoDescription_When_Read_Then_ANeutralDescriptionFromTheSiteNameIsUsed", () => {
        expect(getDefaultDescription(withConfig({description: "", name: "Site Name"}))).toBe("Explore the pages of Site Name.");
    });
});

describe("getSocialImages", () => {
    it("Given_NoOgImageOverride_When_Resolved_Then_TheGeneratedOpenGraphCardIsUsed", () => {
        expect(getSocialImages(withConfig({ogImage: ""})).openGraph).toBe("/opengraph-image");
    });

    it("Given_NoOgImageOverride_When_Resolved_Then_TheGeneratedTwitterCardIsUsed", () => {
        expect(getSocialImages(withConfig({ogImage: ""})).twitter).toBe("/twitter-image");
    });

    it("Given_AnOgImageOverride_When_Resolved_Then_TheOverrideIsUsedForOpenGraph", () => {
        expect(getSocialImages(withConfig({ogImage: "/custom-og.png"})).openGraph).toBe("/custom-og.png");
    });

    it("Given_AnOgImageOverride_When_Resolved_Then_TheOverrideIsUsedForTwitter", () => {
        expect(getSocialImages(withConfig({ogImage: "/custom-og.png"})).twitter).toBe("/custom-og.png");
    });
});

describe("buildRootMetadata", () => {
    const config = withConfig({title: "My Site", description: "Site description", url: "https://example.com"});

    it("Given_TheSiteConfig_When_RootMetadataIsBuilt_Then_TheDefaultTitleIsTheSeoTitle", () => {
        expect(buildRootMetadata(config).title).toEqual({default: "My Site", template: "%s | My Site"});
    });

    it("Given_TheSiteConfig_When_RootMetadataIsBuilt_Then_TheDescriptionIsTheSeoDescription", () => {
        expect(buildRootMetadata(config).description).toBe("Site description");
    });

    it("Given_TheSiteConfig_When_RootMetadataIsBuilt_Then_TheMetadataBaseIsTheSiteUrl", () => {
        expect(String(buildRootMetadata(config).metadataBase)).toBe("https://example.com/");
    });

    it("Given_AnEmptySiteUrl_When_RootMetadataIsBuilt_Then_TheMetadataBaseIsTheLocalFallback", () => {
        expect(String(buildRootMetadata(withConfig({url: ""})).metadataBase)).toBe(FALLBACK_SITE_URL + "/");
    });

    it("Given_TheSiteConfig_When_RootMetadataIsBuilt_Then_TheTwitterCardIsALargeImage", () => {
        expect(buildRootMetadata(config).twitter).toMatchObject({card: "summary_large_image"});
    });

    it("Given_TheSiteConfig_When_RootMetadataIsBuilt_Then_TheOpenGraphImageIsTheGeneratedCard", () => {
        expect(buildRootMetadata(withConfig({ogImage: ""})).openGraph).toMatchObject({images: ["/opengraph-image"]});
    });
});

describe("buildPageMetadata", () => {
    const config = withConfig({title: "My Site"});

    it("Given_APage_When_PageMetadataIsBuilt_Then_TheTitleIsThePageTitle", () => {
        expect(buildPageMetadata(pageSeo.about, config).title).toBe("About");
    });

    it("Given_APage_When_PageMetadataIsBuilt_Then_TheDescriptionIsThePageDescription", () => {
        expect(buildPageMetadata(pageSeo.about, config).description).toBe(pageSeo.about.description);
    });

    it("Given_APage_When_PageMetadataIsBuilt_Then_TheCanonicalIsThePagePath", () => {
        expect(buildPageMetadata(pageSeo.about, config).alternates).toEqual({canonical: "/AboutMe"});
    });

    it("Given_APage_When_PageMetadataIsBuilt_Then_TheOpenGraphTitleIncludesTheSiteTitle", () => {
        expect(buildPageMetadata(pageSeo.about, config).openGraph).toMatchObject({title: "About | My Site"});
    });

    it("Given_APage_When_PageMetadataIsBuilt_Then_TheTwitterImageIsTheGeneratedCard", () => {
        expect(buildPageMetadata(pageSeo.about, withConfig({ogImage: ""})).twitter).toMatchObject({images: ["/twitter-image"]});
    });

    it("Given_TheNotFoundPage_When_PageMetadataIsBuilt_Then_NoCanonicalIsSet", () => {
        expect(buildPageMetadata(pageSeo.notFound, config).alternates).toBeUndefined();
    });
});

describe("buildNotFoundMetadata", () => {
    const config = withConfig({title: "My Site"});

    it("Given_TheNotFoundPage_When_NotFoundMetadataIsBuilt_Then_NoOpenGraphUrlIsSet", () => {
        expect(buildNotFoundMetadata(config).openGraph).not.toHaveProperty("url");
    });

    it("Given_TheNotFoundPage_When_NotFoundMetadataIsBuilt_Then_NoCanonicalIsSet", () => {
        expect(buildNotFoundMetadata(config).alternates).toBeUndefined();
    });

    it("Given_TheNotFoundPage_When_NotFoundMetadataIsBuilt_Then_TheOpenGraphTitleIsTheNotFoundTitle", () => {
        expect(buildNotFoundMetadata(config).openGraph).toMatchObject({title: "Page Not Found | My Site"});
    });

    it("Given_AnEnabledPage_When_PageMetadataIsBuilt_Then_TheOpenGraphUrlIsThePagePath", () => {
        expect(buildPageMetadata(pageSeo.about, config).openGraph).toMatchObject({url: "/AboutMe"});
    });
});

describe("buildHomeMetadata", () => {
    it("Given_TheHomePage_When_HomeMetadataIsBuilt_Then_TheFullTitleIsSetAbsolutely", () => {
        expect(buildHomeMetadata(withConfig({title: "My Site"})).title).toEqual({absolute: "Home | My Site"});
    });
});

describe("pageSeo", () => {
    const entries = Object.values(pageSeo);

    it("Given_AllPages_When_TitlesAreCompared_Then_EveryTitleIsDistinct", () => {
        expect(new Set(entries.map((page) => page.title)).size).toBe(entries.length);
    });

    it("Given_AllPages_When_DescriptionsAreCompared_Then_EveryDescriptionIsDistinct", () => {
        expect(new Set(entries.map((page) => page.description)).size).toBe(entries.length);
    });

    it("Given_AllPages_When_Checked_Then_NoTitleOrDescriptionIsEmpty", () => {
        expect(entries.every((page) => page.title.trim() && page.description.trim())).toBe(true);
    });
});
