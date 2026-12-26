import {hasItems, hasText, resolveAboutSubtitle} from "./aboutContent";

describe("aboutContent", () => {
    it("Given_UndefinedText_When_Checked_Then_HasTextIsFalse", () => {
        expect(hasText(undefined)).toBe(false);
    });

    it("Given_WhitespaceText_When_Checked_Then_HasTextIsFalse", () => {
        expect(hasText("   ")).toBe(false);
    });

    it("Given_VisibleText_When_Checked_Then_HasTextIsTrue", () => {
        expect(hasText("Lead")).toBe(true);
    });

    it("Given_UndefinedList_When_Checked_Then_HasItemsIsFalse", () => {
        expect(hasItems(undefined)).toBe(false);
    });

    it("Given_EmptyList_When_Checked_Then_HasItemsIsFalse", () => {
        expect(hasItems([])).toBe(false);
    });

    it("Given_PopulatedList_When_Checked_Then_HasItemsIsTrue", () => {
        expect(hasItems(["a"])).toBe(true);
    });

    it("Given_NoPositioning_When_Resolved_Then_FallbackIsUsed", () => {
        expect(resolveAboutSubtitle(undefined, "Fallback line")).toBe("Fallback line");
    });

    it("Given_Positioning_When_Resolved_Then_PositioningOverridesFallback", () => {
        expect(resolveAboutSubtitle("Custom line", "Fallback line")).toBe("Custom line");
    });

    it("Given_BlankPositioning_When_Resolved_Then_SubtitleIsOmitted", () => {
        expect(resolveAboutSubtitle("  ", "Fallback line")).toBeUndefined();
    });

    it("Given_NoPositioningAndBlankFallback_When_Resolved_Then_SubtitleIsOmitted", () => {
        expect(resolveAboutSubtitle(undefined, "")).toBeUndefined();
    });
});
