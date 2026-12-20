import React from "react";
import {render, screen} from "@testing-library/react";
import HeaderLogoText from "./HeaderLogoText";

describe("HeaderLogoText", () => {
    it("Given_Text_When_Rendered_Then_TheTextIsASecondLevelHeading", () => {
        render(<HeaderLogoText text="Logo Text"/>);

        expect(screen.getByRole("heading", {level: 2, name: "Logo Text"})).toBeInTheDocument();
    });
});
