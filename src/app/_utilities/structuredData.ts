import {siteConfig} from "@/site.config";
import type {ISiteConfig} from "@/app/_models/siteConfig";
import type {IUserData} from "@/app/_models/user";
import {user} from "../../../data/user";
import {getDefaultDescription, getSiteUrl} from "./metadata";

type JsonLdNode = Record<string, unknown>;

const clean = (value: string | undefined): string | undefined => {
    const trimmed = value?.trim();
    return trimmed ? trimmed : undefined;
};

const isHttpUrl = (value: string | undefined): value is string => {
    if (!value) return false;
    try {
        return ["http:", "https:"].includes(new URL(value).protocol);
    } catch {
        return false;
    }
};

/** Profile links for the Person node: the profile URL plus social links, keeping only valid http(s) URLs without duplicates. */
export const getPersonLinks = (profile: IUserData): string[] => {
    const candidates = [profile.profile.profileURL, ...profile.contactInfo.socials.map((social) => social.url)];
    return [...new Set(candidates.map(clean).filter(isHttpUrl))];
};

/** Builds the WebSite + Person JSON-LD graph from site.config.ts and data/user.ts, leaving out empty values. */
export const buildStructuredData = (config: ISiteConfig = siteConfig, profile: IUserData = user): JsonLdNode => {
    const siteUrl = getSiteUrl(config.site.url);
    const name = clean(profile.profile.name);
    const description = clean(profile.profile.quickDescription) ?? getDefaultDescription(config);
    const links = getPersonLinks(profile);
    const personId = `${siteUrl}/#person`;

    const person: JsonLdNode = {
        "@type": "Person",
        "@id": personId,
        ...(name ? {name} : {}),
        url: siteUrl,
        ...(description ? {description} : {}),
        ...(links.length ? {sameAs: links} : {}),
    };

    const website: JsonLdNode = {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: config.site.name,
        url: siteUrl,
        description: getDefaultDescription(config),
        ...(name ? {publisher: {"@id": personId}} : {}),
    };

    return {
        "@context": "https://schema.org",
        "@graph": [website, person],
    };
};

/** Serializes JSON-LD for a <script> tag, escaping "<" so the content can never close the tag. */
export const serializeJsonLd = (data: JsonLdNode): string =>
    JSON.stringify(data).replace(/</g, "\\u003c");
