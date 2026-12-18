import robots from "./robots";
import {siteConfig} from "@/site.config";

describe("robots", () => {
    it("Given_TheSiteConfig_When_RobotsIsBuilt_Then_AllCrawlersMayReadTheSite", () => {
        expect(robots().rules).toEqual({userAgent: "*", allow: "/"});
    });

    it("Given_TheSiteUrl_When_RobotsIsBuilt_Then_TheSitemapLinkUsesTheSiteUrl", () => {
        expect(robots().sitemap).toBe(siteConfig.site.url.replace(/\/+$/, "") + "/sitemap.xml");
    });
});
