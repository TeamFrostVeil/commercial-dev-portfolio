import React from "react";
import {render, screen} from "@testing-library/react";
import NotFound from "./not-found";
import {siteConfig} from "@/site.config";

describe("NotFound", () => {
    it("Given_TheNotFoundPage_When_Rendered_Then_TheNotFoundCodeIsShown", () => {
        render(<NotFound/>);

        expect(screen.getByRole("heading", {level: 1})).toHaveTextContent("404");
    });

    it("Given_TheNotFoundPage_When_Rendered_Then_TheMessageIsShown", () => {
        render(<NotFound/>);

        expect(screen.getByText("This page doesn't exist or has moved.")).toBeInTheDocument();
    });

    it("Given_TheNotFoundPage_When_Rendered_Then_TheSiteLogoIsShown", () => {
        render(<NotFound/>);

        expect(screen.getByAltText(siteConfig.site.logo.alt)).toBeInTheDocument();
    });

    it("Given_TheNotFoundPage_When_Rendered_Then_TheHomeLinkPointsToHome", () => {
        render(<NotFound/>);

        expect(screen.getByRole("link", {name: "Back to home"})).toHaveAttribute("href", "/");
    });

    it("Given_TheNotFoundPage_When_Rendered_Then_ItIsInsideAMainLandmark", () => {
        render(<NotFound/>);

        expect(screen.getByRole("main")).toContainElement(screen.getByRole("heading", {level: 1}));
    });
});
