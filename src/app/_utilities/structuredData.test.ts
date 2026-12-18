import {siteConfig} from "@/site.config";
import type {IUserData} from "@/app/_models/user";
import {user} from "../../../data/user";
import {buildStructuredData, getPersonLinks, serializeJsonLd} from "./structuredData";

type Graph = {"@graph": Record<string, unknown>[]};

const profileWith = (changes: {name?: string; profileURL?: string; socials?: string[]; quickDescription?: string}): IUserData => ({
    ...user,
    profile: {
        ...user.profile,
        name: changes.name ?? user.profile.name,
        profileURL: changes.profileURL ?? user.profile.profileURL,
        quickDescription: changes.quickDescription ?? user.profile.quickDescription,
    },
    contactInfo: {
        ...user.contactInfo,
        socials: (changes.socials ?? user.contactInfo.socials.map((s) => s.url)).map((url, index) => ({
            ...user.contactInfo.socials[0],
            id: "s" + index,
            url,
        })),
    },
});

describe("getPersonLinks", () => {
    it("Given_AProfileUrlAndSocials_When_Collected_Then_AllValidLinksAreReturned", () => {
        const links = getPersonLinks(profileWith({profileURL: "https://example.org/me", socials: ["https://example.org/social"]}));

        expect(links).toEqual(["https://example.org/me", "https://example.org/social"]);
    });

    it("Given_DuplicateLinks_When_Collected_Then_EachLinkAppearsOnce", () => {
        const links = getPersonLinks(profileWith({profileURL: "https://example.org/me", socials: ["https://example.org/me"]}));

        expect(links).toEqual(["https://example.org/me"]);
    });

    it("Given_EmptyOrInvalidLinks_When_Collected_Then_TheyAreLeftOut", () => {
        const links = getPersonLinks(profileWith({profileURL: "", socials: ["not a url", "mailto:a@example.org"]}));

        expect(links).toEqual([]);
    });
});

describe("buildStructuredData", () => {
    const graph = () => (buildStructuredData(siteConfig, user) as unknown as Graph)["@graph"];

    it("Given_TheSiteAndProfile_When_Built_Then_TheGraphHasAWebSiteAndAPerson", () => {
        expect(graph().map((node) => node["@type"])).toEqual(["WebSite", "Person"]);
    });

    it("Given_TheSiteConfig_When_Built_Then_TheWebSiteNameIsTheSiteName", () => {
        expect(graph()[0].name).toBe(siteConfig.site.name);
    });

    it("Given_TheProfile_When_Built_Then_ThePersonNameIsTheProfileName", () => {
        expect(graph()[1].name).toBe(user.profile.name);
    });

    it("Given_ABlankProfileName_When_Built_Then_ThePersonHasNoName", () => {
        const built = buildStructuredData(siteConfig, profileWith({name: " "})) as unknown as Graph;

        expect(built["@graph"][1]).not.toHaveProperty("name");
    });

    it("Given_ABlankProfileName_When_Built_Then_TheWebSiteHasNoPublisher", () => {
        const built = buildStructuredData(siteConfig, profileWith({name: " "})) as unknown as Graph;

        expect(built["@graph"][0]).not.toHaveProperty("publisher");
    });

    it("Given_NoProfileLinks_When_Built_Then_ThePersonHasNoSameAs", () => {
        const built = buildStructuredData(siteConfig, profileWith({profileURL: "", socials: []})) as unknown as Graph;

        expect(built["@graph"][1]).not.toHaveProperty("sameAs");
    });

    it("Given_ABlankQuickDescription_When_Built_Then_ThePersonUsesTheSiteDescription", () => {
        const built = buildStructuredData(siteConfig, profileWith({quickDescription: ""})) as unknown as Graph;

        expect(built["@graph"][1].description).toBe(siteConfig.seo.description);
    });

    it("Given_TheSiteAndProfile_When_Built_Then_NothingSerializesAsUndefinedOrPlaceholder", () => {
        expect(JSON.stringify(buildStructuredData())).not.toMatch(/undefined|placeholder/i);
    });
});

describe("serializeJsonLd", () => {
    it("Given_AValueContainingAScriptClose_When_Serialized_Then_TheAngleBracketIsEscaped", () => {
        expect(serializeJsonLd({name: "</script>"})).toBe('{"name":"\\u003c/script>"}');
    });

    it("Given_AValueContainingAScriptClose_When_Serialized_Then_NoRawAngleBracketRemains", () => {
        expect(serializeJsonLd({name: "<b>"})).not.toContain("<");
    });
});
