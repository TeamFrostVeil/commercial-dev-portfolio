import {getCurrentYear} from "./dateUtils";

describe("getCurrentYear", () => {
    it("Given_TheCurrentDate_When_TheYearIsRequested_Then_TheCurrentYearIsReturnedAsAString", () => {
        expect(getCurrentYear()).toBe(new Date().getFullYear().toString());
    });
});
