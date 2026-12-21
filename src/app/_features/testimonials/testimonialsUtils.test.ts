import {
    filterValidTestimonials,
    formatAuthorMeta,
    getAuthorInitials,
    getTestimonialsGridClass,
} from "./testimonialsUtils";

describe("getAuthorInitials", () => {
    it("Given_FullName_When_Computed_Then_ReturnsFirstAndLastInitials", () => {
        expect(getAuthorInitials("Jordan Alvarez")).toBe("JA");
    });

    it("Given_ThreePartName_When_Computed_Then_ReturnsFirstAndLastInitials", () => {
        expect(getAuthorInitials("Mary Jane Watson")).toBe("MW");
    });

    it("Given_SingleWordName_When_Computed_Then_ReturnsSingleUppercaseInitial", () => {
        expect(getAuthorInitials("priya")).toBe("P");
    });

    it("Given_BlankName_When_Computed_Then_ReturnsQuestionMarkFallback", () => {
        expect(getAuthorInitials("   ")).toBe("?");
    });
});

describe("formatAuthorMeta", () => {
    it("Given_RoleAndCompany_When_Formatted_Then_JoinsWithMiddleDot", () => {
        expect(formatAuthorMeta("Engineering Manager", "Northstar Logistics")).toBe(
            "Engineering Manager · Northstar Logistics",
        );
    });

    it("Given_RoleWithoutCompany_When_Formatted_Then_OmitsCompanyAndSeparator", () => {
        expect(formatAuthorMeta("Principal Architect")).toBe("Principal Architect");
    });

    it("Given_RoleWithBlankCompany_When_Formatted_Then_OmitsCompanyAndSeparator", () => {
        expect(formatAuthorMeta("Product Director", "   ")).toBe("Product Director");
    });

    it("Given_BlankRoleAndCompany_When_Formatted_Then_ReturnsEmptyString", () => {
        expect(formatAuthorMeta("  ", "  ")).toBe("");
    });
});

describe("getTestimonialsGridClass", () => {
    it("Given_OneItem_When_Computed_Then_UsesSingleColumnWithMaxWidth", () => {
        expect(getTestimonialsGridClass(1)).toBe("grid-cols-1 max-w-2xl");
    });

    it("Given_TwoItems_When_Computed_Then_UsesTwoColumnsAtMd", () => {
        expect(getTestimonialsGridClass(2)).toBe("grid-cols-1 md:grid-cols-2");
    });

    it("Given_ThreeItems_When_Computed_Then_SkipsTwoColumnsAtMdToAvoidOrphan", () => {
        expect(getTestimonialsGridClass(3)).toBe("grid-cols-1 lg:grid-cols-3");
    });

    it("Given_FourItems_When_Computed_Then_UsesTwoByTwoGridAtMd", () => {
        expect(getTestimonialsGridClass(4)).toBe("grid-cols-1 md:grid-cols-2");
    });

    it("Given_FiveOrMoreItems_When_Computed_Then_UsesResponsiveOneTwoThreeGrid", () => {
        expect(getTestimonialsGridClass(5)).toBe("grid-cols-1 md:grid-cols-2 lg:grid-cols-3");
    });
});

describe("filterValidTestimonials", () => {
    it("Given_UndefinedList_When_Filtered_Then_ReturnsEmptyArray", () => {
        expect(filterValidTestimonials(undefined)).toEqual([]);
    });

    it("Given_MixedValidAndBlankEntries_When_Filtered_Then_KeepsOnlyCompleteEntries", () => {
        const result = filterValidTestimonials([
            {quote: "Great work.", author: "Jordan Alvarez", role: "Manager"},
            {quote: "   ", author: "No Quote", role: "Manager"},
            {quote: "Missing author.", author: "   ", role: "Director"},
        ]);

        expect(result).toHaveLength(1);
    });
});
