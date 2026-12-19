import React from "react";
import {render, screen} from "@testing-library/react";
import CopyrightText from "./CopyrightText";
import {getCurrentYear} from "@/app/_utilities/dateUtils";

jest.mock("@/app/_utilities/dateUtils", () => ({
    getCurrentYear: jest.fn(),
}));

describe("CopyrightText", () => {
    it("Given_NameAndYear_When_Rendered_Then_DisplaysCopyrightNotice", () => {
        (getCurrentYear as jest.Mock).mockReturnValue(2026);
        render(<CopyrightText text="Chris Reichert"/>);

        expect(screen.getByText("Chris Reichert © 2026")).toBeInTheDocument();
    });

    it("Given_UpdatedYear_When_Rendered_Then_ReflectsCurrentYear", () => {
        (getCurrentYear as jest.Mock).mockReturnValue(2030);
        render(<CopyrightText text="Chris Reichert"/>);

        expect(screen.getByText("Chris Reichert © 2030")).toBeInTheDocument();
    });
});
