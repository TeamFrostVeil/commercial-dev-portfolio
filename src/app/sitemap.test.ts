import sitemap, {getSitemapPaths, sectionRoutes} from "./sitemap";
import {siteConfig} from "@/site.config";
import type {SectionId} from "@/app/_models/siteConfig";
import {getAllProjects, getProjectPath} from "@/app/_utilities/projects";

describe("getSitemapPaths", () => {
    it("Given_AllSectionsOn_When_PathsAreBuilt_Then_HomeEverySectionAndProjectDetailsAreListed", () => {
        const expectedProjectPaths = getAllProjects().map((project) => getProjectPath(project.slug));

        expect(getSitemapPaths({about: true, experience: true, projects: true, articles: true, contact: true, styleGuide: true}))
            .toEqual(["/", "/AboutMe", "/Experience", "/Projects", "/Articles", "/Contact", "/StyleGuide", ...expectedProjectPaths]);
    });

    it("Given_ASectionOff_When_PathsAreBuilt_Then_ThatSectionIsLeftOut", () => {
        expect(getSitemapPaths({about: true, experience: true, projects: false, articles: true, contact: true, styleGuide: true}))
            .not.toContain("/Projects");
    });

    it("Given_ProjectsSwitchedOff_When_PathsAreBuilt_Then_ProjectDetailPathsAreLeftOut", () => {
        const paths = getSitemapPaths({about: true, experience: true, projects: false, articles: true, contact: true, styleGuide: true});

        expect(paths.some((path) => path.startsWith("/Projects/"))).toBe(false);
    });

    it("Given_ProjectsSwitchedOn_When_PathsAreBuilt_Then_ProjectDetailPathsAreIncluded", () => {
        const firstProjectPath = getProjectPath(getAllProjects()[0].slug);

        expect(getSitemapPaths({about: true, experience: true, projects: true, articles: false, contact: true, styleGuide: true}))
            .toContain(firstProjectPath);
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
        siteConfig.sections.projects = true;
    });

    it("Given_TheSiteUrl_When_TheSitemapIsBuilt_Then_EveryUrlStartsWithTheSiteUrl", () => {
        const base = siteConfig.site.url.replace(/\/+$/, "");

        expect(sitemap().every((entry) => entry.url.startsWith(base + "/"))).toBe(true);
    });

    it("Given_ArticlesSwitchedOff_When_TheSitemapIsBuilt_Then_ArticlesIsNotListed", () => {
        siteConfig.sections.articles = false;

        expect(sitemap().map((entry) => entry.url).some((url) => url.endsWith("/Articles"))).toBe(false);
    });

    it("Given_ProjectsSwitchedOn_When_TheSitemapIsBuilt_Then_ProjectDetailUrlsAreListed", () => {
        siteConfig.sections.projects = true;
        const firstProjectPath = getProjectPath(getAllProjects()[0].slug);

        expect(sitemap().map((entry) => entry.url).some((url) => url.endsWith(firstProjectPath))).toBe(true);
    });

    it("Given_ProjectsSwitchedOff_When_TheSitemapIsBuilt_Then_ProjectDetailUrlsAreNotListed", () => {
        siteConfig.sections.projects = false;

        expect(sitemap().map((entry) => entry.url).some((url) => url.includes("/Projects/"))).toBe(false);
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
