import {DEFAULT_SITE_LANG, resolveSiteLang} from "./siteLang";

describe("resolveSiteLang", () => {
    it("Given_EnglishTag_When_Resolved_Then_ReturnsEn", () => {
        expect(resolveSiteLang("en")).toBe("en");
    });

    it("Given_SpanishTag_When_Resolved_Then_ReturnsEs", () => {
        expect(resolveSiteLang("es")).toBe("es");
    });

    it("Given_RegionalBcp47Tag_When_Resolved_Then_ReturnsTag", () => {
        expect(resolveSiteLang("fr-CA")).toBe("fr-CA");
    });

    it("Given_PaddedValidTag_When_Resolved_Then_TrimsWhitespace", () => {
        expect(resolveSiteLang("  de-DE  ")).toBe("de-DE");
    });

    it("Given_UndefinedTag_When_Resolved_Then_FallsBackToDefaultEn", () => {
        expect(resolveSiteLang(undefined)).toBe(DEFAULT_SITE_LANG);
    });

    it("Given_EmptyString_When_Resolved_Then_FallsBackToDefaultEn", () => {
        expect(resolveSiteLang("")).toBe(DEFAULT_SITE_LANG);
    });

    it("Given_WhitespaceOnlyTag_When_Resolved_Then_FallsBackToDefaultEn", () => {
        expect(resolveSiteLang("   ")).toBe(DEFAULT_SITE_LANG);
    });

    it("Given_UnderscoreLocaleTag_When_Resolved_Then_FallsBackToDefaultEn", () => {
        expect(resolveSiteLang("en_US")).toBe(DEFAULT_SITE_LANG);
    });

    it("Given_MalformedTagWithSpecialChars_When_Resolved_Then_FallsBackToDefaultEn", () => {
        expect(resolveSiteLang("en<script>")).toBe(DEFAULT_SITE_LANG);
    });
});
