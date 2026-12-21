import type {Metadata} from "next";
import {siteConfig} from "@/site.config";
import type {ISiteConfig} from "@/app/_models/siteConfig";

/** Used as metadataBase when site.url is empty or not a valid absolute URL. */
export const FALLBACK_SITE_URL = "http://localhost:3000";


/** Returns site.url without a trailing slash, or the local fallback when it is empty or invalid. */
export const getSiteUrl = (url: string = siteConfig.site.url): string => {
    const trimmed = url.trim().replace(/\/+$/, "");
    if (!trimmed) {
        return FALLBACK_SITE_URL;
    }
    try {
        return new URL(trimmed).toString().replace(/\/+$/, "");
    } catch {
        return FALLBACK_SITE_URL;
    }
};

/** Builds a metadataBase URL that never throws, even when site.url is empty or invalid. */
export const getMetadataBase = (url: string = siteConfig.site.url): URL => new URL(getSiteUrl(url));

/** The site-wide title: seo.title when set, otherwise the site name. */
export const getDefaultTitle = (config: ISiteConfig = siteConfig): string =>
    config.seo.title.trim() || config.site.name;

/** The site-wide description: seo.description when set, otherwise a neutral line built from the site name. */
export const getDefaultDescription = (config: ISiteConfig = siteConfig): string =>
    config.seo.description.trim() || `Explore the pages of ${config.site.name}.`;

/** The configured OG image override, or undefined when none is set (the generated card is used). */
export const getOgImageOverride = (config: ISiteConfig = siteConfig): string | undefined =>
    config.seo.ogImage.trim() || undefined;

/**
 * Social preview images: the seo.ogImage override when set, otherwise the generated
 * cards. Next.js replaces (rather than merges) openGraph/twitter set by a page, so
 * every page lists its images explicitly.
 */
export const getSocialImages = (config: ISiteConfig = siteConfig): {openGraph: string; twitter: string} => {
    const override = getOgImageOverride(config);
    return {
        openGraph: override ?? "/opengraph-image",
        twitter: override ?? "/twitter-image",
    };
};

/** Root metadata for the whole site, exported from src/app/layout.tsx. */
export const buildRootMetadata = (config: ISiteConfig = siteConfig): Metadata => {
    const title = getDefaultTitle(config);
    const description = getDefaultDescription(config);
    const social = getSocialImages(config);

    return {
        metadataBase: getMetadataBase(config.site.url),
        title: {
            default: title,
            template: `%s | ${title}`,
        },
        description,
        applicationName: config.site.name,
        openGraph: {
            type: "website",
            siteName: config.site.name,
            title,
            description,
            url: "/",
            images: [social.openGraph],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [social.twitter],
        },
    };
};

/** Placeholder path marking the not-found page, which gets no canonical URL. */
const pageSeoNotFoundPath = "/404";

export interface IPageSeo {
    title: string;
    description: string;
    path: string;
}

/**
 * Per-page metadata: the root title template adds the site title, and OG/Twitter follow the page.
 * Use buildHomeMetadata for the home page, whose title sits in the same segment as the root layout, so the
 * template does not apply and the full title is set explicitly.
 */
export const buildPageMetadata = (
    {title, description, path}: IPageSeo,
    config: ISiteConfig = siteConfig,
    isHome = false,
): Metadata => {
    const fullTitle = `${title} | ${getDefaultTitle(config)}`;
    const social = getSocialImages(config);
    const isNotFound = path === pageSeoNotFoundPath;

    return {
        title: isHome ? {absolute: fullTitle} : title,
        description,
        ...(isNotFound ? {} : {alternates: {canonical: path}}),
        openGraph: {
            type: "website",
            siteName: config.site.name,
            title: fullTitle,
            description,
            ...(isNotFound ? {} : {url: path}),
            images: [social.openGraph],
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description,
            images: [social.twitter],
        },
    };
};

/** Titles and descriptions for each page. Keep them distinct so every page has its own title. */
export const pageSeo = {
    home: {
        title: "Home",
        description: "Home page with an introduction, featured work, and links to the rest of the site.",
        path: "/",
    },
    about: {
        title: "About",
        description: "Background, skills, languages, and tools.",
        path: "/AboutMe",
    },
    experience: {
        title: "Experience",
        description: "Work history, roles, and the projects delivered in each role.",
        path: "/Experience",
    },
    projects: {
        title: "Projects",
        description: "Selected projects, with the technologies used and links to the code.",
        path: "/Projects",
    },
    articles: {
        title: "Articles",
        description: "Articles and writing.",
        path: "/Articles",
    },
    contact: {
        title: "Contact",
        description: "Get in touch by contact form or email.",
        path: "/Contact",
    },
    styleGuide: {
        title: "Style Guide",
        description: "Theme tokens and reusable UI components: colours, typography, buttons, pills, cards, and form inputs.",
        path: "/StyleGuide",
    },
    notFound: {
        title: "Page Not Found",
        description: "This page doesn't exist or has moved.",
        path: pageSeoNotFoundPath,
    },
} satisfies Record<string, IPageSeo>;


/** Not-found metadata for unknown URLs and disabled sections: no canonical URL and no og:url. */
export const buildNotFoundMetadata = (config: ISiteConfig = siteConfig): Metadata =>
    buildPageMetadata(pageSeo.notFound, config);

/** Home page metadata, with the full "Home | site title" title set explicitly. */
export const buildHomeMetadata = (config: ISiteConfig = siteConfig): Metadata =>
    buildPageMetadata(pageSeo.home, config, true);
