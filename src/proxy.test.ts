/**
 * @jest-environment node
 */
import {NextRequest} from "next/server";
import {siteConfig} from "@/site.config";
import type {SectionId} from "@/app/_models/siteConfig";
import {config, getSectionForPath, proxy} from "./proxy";
import {sectionRoutes} from "@/app/sitemap";

const request = (path: string) => new NextRequest(new URL(path, "http://localhost:3000"));

const rewriteTarget = (path: string): string | null => {
    const response = proxy(request(path));
    return response.headers.get("x-middleware-rewrite");
};

describe("getSectionForPath", () => {
    it("Given_ASectionRoute_When_LookedUp_Then_TheSectionIsReturned", () => {
        expect(getSectionForPath("/Articles")).toBe("articles");
    });

    it("Given_ASectionRouteInLowerCase_When_LookedUp_Then_TheSectionIsReturned", () => {
        expect(getSectionForPath("/projects")).toBe("projects");
    });

    it("Given_ASectionRouteWithATrailingSlash_When_LookedUp_Then_TheSectionIsReturned", () => {
        expect(getSectionForPath("/Contact/")).toBe("contact");
    });

    it("Given_APathThatIsNotASectionRoute_When_LookedUp_Then_NoSectionIsReturned", () => {
        expect(getSectionForPath("/")).toBeUndefined();
    });
});

describe("proxy", () => {
    const sections: SectionId[] = ["about", "experience", "projects", "articles", "contact"];

    beforeEach(() => {
        sections.forEach((section) => {
            siteConfig.sections[section] = true;
        });
    });

    it("Given_ArticlesSwitchedOff_When_ArticlesIsRequested_Then_ItIsRewrittenToTheNotFoundRoute", () => {
        siteConfig.sections.articles = false;

        expect(rewriteTarget("/Articles")).toBe("http://localhost:3000/_not-found");
    });

    it("Given_ProjectsSwitchedOff_When_ProjectsIsRequested_Then_ItIsRewrittenToTheNotFoundRoute", () => {
        siteConfig.sections.projects = false;

        expect(rewriteTarget("/Projects")).toBe("http://localhost:3000/_not-found");
    });

    it("Given_AboutSwitchedOff_When_AboutMeIsRequested_Then_ItIsRewrittenToTheNotFoundRoute", () => {
        siteConfig.sections.about = false;

        expect(rewriteTarget("/AboutMe")).toBe("http://localhost:3000/_not-found");
    });

    it("Given_ExperienceSwitchedOff_When_ExperienceIsRequested_Then_ItIsRewrittenToTheNotFoundRoute", () => {
        siteConfig.sections.experience = false;

        expect(rewriteTarget("/Experience")).toBe("http://localhost:3000/_not-found");
    });

    it("Given_ContactSwitchedOff_When_ContactIsRequested_Then_ItIsRewrittenToTheNotFoundRoute", () => {
        siteConfig.sections.contact = false;

        expect(rewriteTarget("/Contact")).toBe("http://localhost:3000/_not-found");
    });

    it("Given_ArticlesSwitchedOn_When_ArticlesIsRequested_Then_TheRequestContinuesToThePage", () => {
        expect(rewriteTarget("/Articles")).toBeNull();
    });

    it("Given_ProjectsSwitchedOff_When_ArticlesIsRequested_Then_TheRequestContinuesToThePage", () => {
        siteConfig.sections.projects = false;

        expect(proxy(request("/Articles")).headers.get("x-middleware-next")).toBe("1");
    });

    it("Given_AllSectionsSwitchedOff_When_HomeIsRequested_Then_TheRequestContinuesToThePage", () => {
        sections.forEach((section) => {
            siteConfig.sections[section] = false;
        });

        expect(rewriteTarget("/")).toBeNull();
    });
});

describe("proxy and sitemap section paths", () => {
    it("Given_TheProxyMatcherAndTheSitemapSectionRoutes_When_Compared_Then_TopLevelPathsMatch", () => {
        const sitemapPaths = Object.values(sectionRoutes).map((path) => path.toLowerCase()).sort();
        const topLevelMatchers = config.matcher
            .filter((path) => !path.includes(":"))
            .map((path) => path.toLowerCase())
            .sort();

        expect(topLevelMatchers).toEqual(sitemapPaths);
    });

    it("Given_TheProxyMatcher_When_Read_Then_EveryWildcardEntryBelongsToASectionRoute", () => {
        const sitemapPaths = new Set(Object.values(sectionRoutes).map((path) => path.toLowerCase()));
        const wildcardBases = config.matcher
            .filter((path) => path.includes(":"))
            .map((path) => path.replace(/\/:.*$/, "").toLowerCase());

        expect(wildcardBases.every((base) => sitemapPaths.has(base))).toBe(true);
    });
});

describe("proxy project detail routes", () => {
    afterEach(() => {
        siteConfig.sections.projects = true;
    });

    it("Given_AProjectDetailPath_When_LookedUp_Then_TheProjectsSectionIsReturned", () => {
        expect(getSectionForPath("/Projects/personal-fintech-app")).toBe("projects");
    });

    it("Given_ALowercaseProjectDetailPath_When_LookedUp_Then_TheProjectsSectionIsReturned", () => {
        expect(getSectionForPath("/projects/does-not-exist/")).toBe("projects");
    });

    it("Given_ProjectsSwitchedOff_When_AProjectDetailPathIsRequested_Then_ItIsRewrittenToTheNotFoundRoute", () => {
        siteConfig.sections.projects = false;

        expect(rewriteTarget("/Projects/personal-fintech-app")).toBe("http://localhost:3000/_not-found");
    });

    it("Given_ProjectsSwitchedOn_When_AProjectDetailPathIsRequested_Then_TheRequestContinuesToThePage", () => {
        siteConfig.sections.projects = true;

        expect(rewriteTarget("/Projects/personal-fintech-app")).toBeNull();
    });

    it("Given_TheProxyMatcher_When_Read_Then_ItIncludesTheProjectDetailWildcard", () => {
        expect(config.matcher).toContain("/Projects/:path*");
    });
});

describe("proxy style guide", () => {
    afterEach(() => {
        siteConfig.sections.styleGuide = true;
    });

    it("Given_TheStyleGuideRoute_When_LookedUp_Then_TheStyleGuideSectionIsReturned", () => {
        expect(getSectionForPath("/StyleGuide")).toBe("styleGuide");
    });

    it("Given_StyleGuideSwitchedOff_When_StyleGuideIsRequested_Then_ItIsRewrittenToTheNotFoundRoute", () => {
        siteConfig.sections.styleGuide = false;

        expect(rewriteTarget("/StyleGuide")).toBe("http://localhost:3000/_not-found");
    });

    it("Given_StyleGuideSwitchedOff_When_StyleGuideIsRequestedInLowerCase_Then_ItIsRewrittenToTheNotFoundRoute", () => {
        siteConfig.sections.styleGuide = false;

        expect(rewriteTarget("/styleguide")).toBe("http://localhost:3000/_not-found");
    });

    it("Given_StyleGuideSwitchedOn_When_StyleGuideIsRequested_Then_TheRequestContinuesToThePage", () => {
        siteConfig.sections.styleGuide = true;

        expect(rewriteTarget("/StyleGuide")).toBeNull();
    });

    it("Given_TheProxyMatcher_When_Read_Then_ItIncludesTheStyleGuideRoute", () => {
        expect(config.matcher).toContain("/StyleGuide");
    });
});
