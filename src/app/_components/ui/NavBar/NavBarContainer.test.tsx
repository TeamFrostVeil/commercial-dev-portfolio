import React from "react";
import {render, screen} from "@testing-library/react";
import NavBarContainer from "./NavBarContainer";
import {siteConfig} from "@/site.config";
import type {IImageData} from "@/app/_models/user";

const mockLogo: IImageData = {
    image: {src: "/mock-logo.png", width: 80, height: 80},
    alt: "Mock Logo",
};

describe("NavBarContainer", () => {
    it("Given_LogoProp_When_Rendered_Then_DisplaysLogoImageAsDecorative", () => {
        const {container} = render(<NavBarContainer logo={mockLogo}><span>Child</span></NavBarContainer>);

        expect(container.querySelector("img")).toHaveAttribute("alt", "");
    });

    it("Given_SiteConfig_When_Rendered_Then_DisplaysSiteNameInHomeLink", () => {
        render(<NavBarContainer logo={mockLogo}><span>Child</span></NavBarContainer>);

        expect(screen.getByRole("link", {name: new RegExp(siteConfig.site.name)})).toHaveAttribute("href", "/");
    });

    it("Given_Children_When_Rendered_Then_RendersChildrenInsideNav", () => {
        render(<NavBarContainer logo={mockLogo}><span>Nav Child</span></NavBarContainer>);

        expect(screen.getByText("Nav Child")).toBeInTheDocument();
    });
});
