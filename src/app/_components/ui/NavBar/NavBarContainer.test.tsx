import React from "react";
import {render, screen} from "@testing-library/react";
import NavBarContainer from "./NavBarContainer";

const logo = {image: {src: "/logo.png", width: 80, height: 80}, alt: "Site logo"};

describe("NavBarContainer", () => {
    it("Given_ALogo_When_Rendered_Then_TheLogoImageIsShown", () => {
        render(<NavBarContainer logo={logo}><span>child</span></NavBarContainer>);

        expect(screen.getByAltText("Site logo")).toBeInTheDocument();
    });

    it("Given_ALogo_When_Rendered_Then_TheLogoLinksToHome", () => {
        render(<NavBarContainer logo={logo}><span>child</span></NavBarContainer>);

        expect(screen.getByRole("link")).toHaveAttribute("href", "/");
    });

    it("Given_NoLogo_When_Rendered_Then_NoImageIsShown", () => {
        render(<NavBarContainer><span>child</span></NavBarContainer>);

        expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });

    it("Given_Children_When_Rendered_Then_TheyAreShownInsideTheNav", () => {
        render(<NavBarContainer logo={logo}><span>child</span></NavBarContainer>);

        expect(screen.getByRole("navigation")).toContainElement(screen.getByText("child"));
    });
});
