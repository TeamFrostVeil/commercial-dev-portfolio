import React from "react";
import {fireEvent, render, screen} from "@testing-library/react";
import NavBar from "./NavBar";
import type {INavigation} from "@/app/_models/navigation";

jest.mock("next/navigation", () => ({
    usePathname: () => "/Experience",
}));

jest.mock("next-themes", () => ({
    useTheme: () => ({systemTheme: "light", theme: "light", setTheme: jest.fn()}),
}));

jest.mock("@fortawesome/react-fontawesome", () => ({
    FontAwesomeIcon: () => <span/>,
}));

const navigations: INavigation[] = [
    {label: "About", path: "/AboutMe"},
    {label: "Experience", path: "/Experience"},
    {label: "Projects", path: "/Projects"},
];

const openDrawer = () => {
    render(<NavBar navigations={navigations} showThemeChange={false}/>);
    fireEvent.click(screen.getByRole("button", {name: "Open navigation menu"}));
};

const drawerLink = (name: string) => {
    const drawer = document.getElementById("mobile-nav-drawer")!;
    return Array.from(drawer.querySelectorAll("a")).find((link) => link.textContent === name)!;
};

describe("NavBar mobile drawer active link (#390)", () => {
    it("Given_TheExperienceRoute_When_TheDrawerIsOpen_Then_TheExperienceLinkIsCurrent", () => {
        openDrawer();

        expect(drawerLink("Experience")).toHaveAttribute("aria-current", "page");
    });

    it("Given_TheExperienceRoute_When_TheDrawerIsOpen_Then_TheActiveLinkHasTheLeftAccentBorder", () => {
        openDrawer();

        expect(drawerLink("Experience")).toHaveClass("border-l-[3px]", "border-accent", "bg-page");
    });

    it("Given_TheExperienceRoute_When_TheDrawerIsOpen_Then_TheActiveLinkIsNotUnderlined", () => {
        openDrawer();

        expect(drawerLink("Experience")).not.toHaveClass("underline");
    });

    it("Given_TheExperienceRoute_When_TheDrawerIsOpen_Then_AnInactiveLinkHasNoAriaCurrent", () => {
        openDrawer();

        expect(drawerLink("Projects")).not.toHaveAttribute("aria-current");
    });

    it("Given_TheDrawerIsOpen_When_Rendered_Then_TheDrawerUsesTheSpecifiedSpacing", () => {
        openDrawer();

        expect(document.getElementById("mobile-nav-drawer")).toHaveClass("px-4", "pt-2", "pb-5");
    });

    it("Given_TheDrawerIsOpen_When_Rendered_Then_TheTransitionRespectsReducedMotion", () => {
        openDrawer();

        expect(document.getElementById("mobile-nav-drawer")).toHaveClass(
            "motion-reduce:transition-none",
            "motion-reduce:transform-none",
        );
    });
});
