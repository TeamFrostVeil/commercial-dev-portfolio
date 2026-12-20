import React from "react";
import {render, screen} from "@testing-library/react";
import HeaderGenericText from "./HeaderGenericText";

describe("HeaderGenericText", () => {
    it("Given_Text_When_Rendered_Then_TheTextIsThePageHeading", () => {
        render(<HeaderGenericText text="Test Header"/>);

        expect(screen.getByRole("heading", {level: 1, name: "Test Header"})).toBeInTheDocument();
    });
});
