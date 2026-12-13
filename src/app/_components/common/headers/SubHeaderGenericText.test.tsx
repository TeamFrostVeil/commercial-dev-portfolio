import React from "react";
import {render, screen} from "@testing-library/react";
import SubHeaderGenericText from "./SubHeaderGenericText";

describe("SubHeaderGenericText", () => {
    it("Given_Text_When_Rendered_Then_TheTextIsShown", () => {
        render(<SubHeaderGenericText text="Sub header"/>);

        expect(screen.getByText("Sub header")).toBeInTheDocument();
    });

    it("Given_Text_When_Rendered_Then_TheTextIsSemibold", () => {
        render(<SubHeaderGenericText text="Sub header"/>);

        expect(screen.getByText("Sub header")).toHaveClass("font-semibold");
    });
});
