import React from "react";
import {render, screen} from "@testing-library/react";
import SubMenuItemLink from "./SubMenuItemLink";

describe("SubMenuItemLink", () => {
    it("Given_Text_When_Rendered_Then_TheTextIsShown", () => {
        render(<SubMenuItemLink text="Read more at " url="/docs" urlText="the docs"/>);

        expect(screen.getByText(/Read more at/)).toBeInTheDocument();
    });

    it("Given_AUrl_When_Rendered_Then_TheLinkPointsToIt", () => {
        render(<SubMenuItemLink text="Read more at " url="/docs" urlText="the docs"/>);

        expect(screen.getByRole("link", {name: "the docs"})).toHaveAttribute("href", "/docs");
    });
});
