import sitemap, {getSitemapPaths, sectionRoutes} from "./sitemap";
import {siteConfig} from "@/site.config";
import type {SectionId} from "@/app/_models/siteConfig";

describe("getSitemapPaths", () => {
    it("Given_AllSectionsOn_When_PathsAreBuilt_Then_HomeAndEverySectionAreListed", () => {
        expect(getSitemapPaths({about: true, experience: true, projects: true, articles: true, contact: true}))
            .toEqual(["/", "/AboutMe", "/Experience", "/Projects", "/Articles", "/Contact"]);
    });

    it("Given_ASectionOff_When_PathsAreBuilt_Then_ThatSectionIsLeftOut", () => {
        expect(getSitemapPaths({about: true, experience: true, projects: false, articles: true, contact: true}))
            .not.toContain("/Projects");
    });

    it("Given_AllSectionsOff_When_PathsAreBuilt_Then_OnlyHomeIsListed", () => {
        expect(getSitemapPaths({about: false, experience: false, projects: false, articles: false, contact: false}))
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
