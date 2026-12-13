import React from "react";
import {render, screen} from "@testing-library/react";
import NavBarStandardView from "./NavBarStandardView";

const navigations = [
    {label: "About", path: "/AboutMe"},
    {label: "Contact", path: "/Contact"},
];

const renderView = (showThemeChange = true) =>
    render(
        <NavBarStandardView
            navigations={navigations}
            showThemeChange={showThemeChange}
            renderThemeChanger={() => <button>Theme toggle</button>}
        />,
    );

describe("NavBarStandardView", () => {
    it("Given_Navigations_When_Rendered_Then_OneLinkIsShownForEach", () => {
        renderView();

        expect(screen.getAllByRole("link")).toHaveLength(2);
    });

    it("Given_Navigations_When_Rendered_Then_EachLinkUsesItsPath", () => {
        renderView();

        expect(screen.getByRole("link", {name: "Contact"})).toHaveAttribute("href", "/Contact");
    });

    it("Given_ShowThemeChange_When_Rendered_Then_TheThemeToggleIsShown", () => {
        renderView(true);

        expect(screen.getByRole("button", {name: "Theme toggle"})).toBeInTheDocument();
    });

    it("Given_NoThemeChange_When_Rendered_Then_TheThemeToggleIsHidden", () => {
        renderView(false);

        expect(screen.queryByRole("button", {name: "Theme toggle"})).not.toBeInTheDocument();
    });
});
