import type {MetadataRoute} from "next";
import {siteConfig} from "@/site.config";
import type {SectionFlags, SectionId} from "@/app/_models/siteConfig";
import {getSiteUrl} from "@/app/_utilities/metadata";

/** Every section route. Articles is not in the nav list, so the paths live here. */
export const sectionRoutes: Record<SectionId, string> = {
    about: "/AboutMe",
    experience: "/Experience",
    projects: "/Projects",
    articles: "/Articles",
    contact: "/Contact",
    styleGuide: "/StyleGuide",
};

/** Home plus the routes of sections that are switched on. */
export const getSitemapPaths = (sections: SectionFlags = siteConfig.sections): string[] => [
    "/",
    ...(Object.keys(sectionRoutes) as SectionId[])
        .filter((section) => sections[section])
        .map((section) => sectionRoutes[section]),
];

export default function sitemap(): MetadataRoute.Sitemap {
    const siteUrl = getSiteUrl();
    return getSitemapPaths().map((path) => ({
        url: path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`,
    }));
}
