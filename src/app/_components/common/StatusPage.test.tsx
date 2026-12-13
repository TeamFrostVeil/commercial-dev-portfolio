import React from "react";
import {render, screen} from "@testing-library/react";
import StatusPage from "./StatusPage";
import {siteConfig} from "@/site.config";

describe("StatusPage", () => {
    it("Given_AStatusPage_When_Rendered_Then_TheSiteLogoIsShown", () => {
        render(<StatusPage><p>content</p></StatusPage>);

        expect(screen.getByAltText(siteConfig.site.logo.alt)).toBeInTheDocument();
    });

    it("Given_Children_When_Rendered_Then_TheyAreShown", () => {
        render(<StatusPage><p>content</p></StatusPage>);

        expect(screen.getByText("content")).toBeInTheDocument();
    });

    it("Given_Children_When_Rendered_Then_TheyAreInsideTheMainLandmark", () => {
        render(<StatusPage><p>content</p></StatusPage>);

        expect(screen.getByRole("main")).toContainElement(screen.getByText("content"));
    });
});
