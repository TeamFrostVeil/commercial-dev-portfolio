import sitemap, {getSitemapPaths, sectionRoutes} from "./sitemap";
import {siteConfig} from "@/site.config";
import type {SectionId} from "@/app/_models/siteConfig";

describe("getSitemapPaths", () => {
    it("Given_AllSectionsOn_When_PathsAreBuilt_Then_HomeAndEverySectionAreListed", () => {
        expect(getSitemapPaths({about: true, experience: true, projects: true, articles: true, contact: true, styleGuide: true}))
            .toEqual(["/", "/AboutMe", "/Experience", "/Projects", "/Articles", "/Contact", "/StyleGuide"]);
    });

    it("Given_ASectionOff_When_PathsAreBuilt_Then_ThatSectionIsLeftOut", () => {
        expect(getSitemapPaths({about: true, experience: true, projects: false, articles: true, contact: true, styleGuide: true}))
            .not.toContain("/Projects");
    });

    it("Given_AllSectionsOff_When_PathsAreBuilt_Then_OnlyHomeIsListed", () => {
        expect(getSitemapPaths({about: false, experience: false, projects: false, articles: false, contact: false, styleGuide: false}))
            .toEqual(["/"]);
    });

    it("Given_TheSectionRoutes_When_ComparedWithTheNavList_Then_NavPathsMatch", () => {
        const matches = siteConfig.navigation.every((item) => sectionRoutes[item.section] === item.path);

        expect(matches).toBe(true);
    });
});

describe("sitemap", () => {
    afterEach(() => {
        jest.restoreAllMocks();
        siteConfig.sections.articles = false;
    });

    it("Given_TheSiteUrl_When_TheSitemapIsBuilt_Then_EveryUrlStartsWithTheSiteUrl", () => {
        const base = siteConfig.site.url.replace(/\/+$/, "");

        expect(sitemap().every((entry) => entry.url.startsWith(base + "/"))).toBe(true);
    });

    it("Given_ArticlesSwitchedOff_When_TheSitemapIsBuilt_Then_ArticlesIsNotListed", () => {
        siteConfig.sections.articles = false;

        expect(sitemap().map((entry) => entry.url).some((url) => url.endsWith("/Articles"))).toBe(false);
    });

    it("Given_TheCurrentConfig_When_TheSitemapIsBuilt_Then_HomeIsListed", () => {
        const sections = Object.keys(sectionRoutes) as SectionId[];

        expect(sections.length > 0 && sitemap()[0].url.endsWith("/")).toBe(true);
    });
});

describe("sitemap style guide", () => {
    afterEach(() => {
        siteConfig.sections.styleGuide = true;
    });

    it("Given_TheSectionRoutes_When_Read_Then_StyleGuideMapsToTheStyleGuideRoute", () => {
        expect(sectionRoutes.styleGuide).toBe("/StyleGuide");
    });

    it("Given_StyleGuideSwitchedOn_When_PathsAreBuilt_Then_StyleGuideIsListed", () => {
        expect(getSitemapPaths({about: true, experience: true, projects: true, articles: false, contact: true, styleGuide: true}))
            .toContain("/StyleGuide");
    });

    it("Given_StyleGuideSwitchedOff_When_PathsAreBuilt_Then_StyleGuideIsLeftOut", () => {
        expect(getSitemapPaths({about: true, experience: true, projects: true, articles: false, contact: true, styleGuide: false}))
            .not.toContain("/StyleGuide");
    });

    it("Given_StyleGuideSwitchedOff_When_TheSitemapIsBuilt_Then_StyleGuideIsNotListed", () => {
        siteConfig.sections.styleGuide = false;

        expect(sitemap().map((entry) => entry.url).some((url) => url.endsWith("/StyleGuide"))).toBe(false);
    });

    it("Given_TheDefaultConfig_When_TheSitemapIsBuilt_Then_StyleGuideIsListed", () => {
        expect(sitemap().map((entry) => entry.url).some((url) => url.endsWith("/StyleGuide"))).toBe(true);
    });
});
