import React from "react";
import {render, screen} from "@testing-library/react";
import HeaderLinkText from "./HeaderLinkText";

describe("HeaderLinkText", () => {
    it("Given_LinkText_When_Rendered_Then_TheLinkIsNamedAfterIt", () => {
        render(<HeaderLinkText url="/test-url" urlText="Test Link"/>);

        expect(screen.getByRole("link", {name: "Test Link"})).toBeInTheDocument();
    });

    it("Given_AUrl_When_Rendered_Then_TheLinkPointsToIt", () => {
        render(<HeaderLinkText url="/test-url" urlText="Test Link"/>);

        expect(screen.getByRole("link", {name: "Test Link"})).toHaveAttribute("href", "/test-url");
    });

    it("Given_LinkText_When_Rendered_Then_TheTextIsASecondLevelHeading", () => {
        render(<HeaderLinkText url="/test-url" urlText="Test Link"/>);

        expect(screen.getByRole("heading", {level: 2, name: "Test Link"})).toBeInTheDocument();
    });
});
