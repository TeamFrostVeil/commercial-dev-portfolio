import React from "react";
import {render, screen} from "@testing-library/react";
import LinkText from "./LinkText";

describe("LinkText", () => {
    it("Given_LinkText_When_Rendered_Then_TheLinkIsNamedAfterIt", () => {
        render(<LinkText url="/test-url" urlText="Test Link"/>);

        expect(screen.getByRole("link", {name: "Test Link"})).toBeInTheDocument();
    });

    it("Given_AUrl_When_Rendered_Then_TheLinkPointsToIt", () => {
        render(<LinkText url="/test-url" urlText="Test Link"/>);

        expect(screen.getByRole("link", {name: "Test Link"})).toHaveAttribute("href", "/test-url");
    });

    it("Given_NoLinkText_When_Rendered_Then_TheLinkShowsTheFallbackText", () => {
        render(<LinkText url="/test-url"/>);

        expect(screen.getByRole("link", {name: "no text"})).toBeInTheDocument();
    });
});
