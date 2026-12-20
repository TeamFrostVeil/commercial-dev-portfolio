import React from "react";
import {render, screen} from "@testing-library/react";
import TextSectionHeaderGenericText from "./TextSectionHeaderGenericText";

describe("TextSectionHeaderGenericText", () => {
    it("Given_Text_When_Rendered_Then_TheTextIsShown", () => {
        render(<TextSectionHeaderGenericText text="Section header"/>);

        expect(screen.getByText("Section header")).toBeInTheDocument();
    });

    it("Given_Text_When_Rendered_Then_ItIsNotAnnouncedAsAHeading", () => {
        render(<TextSectionHeaderGenericText text="Section header"/>);

        expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    });
});
