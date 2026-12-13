import React from "react";
import {fireEvent, render, screen} from "@testing-library/react";
import NavBarMobileView from "./NavBarMobileView";

const navigations = [
    {label: "About", path: "/AboutMe"},
    {label: "Contact", path: "/Contact"},
];

const menuToggle = () => screen.getAllByRole("button")[0];
const drawer = (container: HTMLElement) => container.querySelector("ul")!.parentElement!;

describe("NavBarMobileView", () => {
    it("Given_Navigations_When_Rendered_Then_OneLinkIsShownForEach", () => {
        render(<NavBarMobileView navigations={navigations}/>);

        expect(screen.getAllByRole("link")).toHaveLength(2);
    });

    it("Given_Navigations_When_Rendered_Then_EachLinkUsesItsPath", () => {
        render(<NavBarMobileView navigations={navigations}/>);

        expect(screen.getByRole("link", {name: "About"})).toHaveAttribute("href", "/AboutMe");
    });

    it("Given_TheClosedMenu_When_Rendered_Then_TheDrawerIsOffScreen", () => {
        const {container} = render(<NavBarMobileView navigations={navigations}/>);

        expect(drawer(container)).toHaveClass("left-[-100%]");
    });

    it("Given_TheClosedMenu_When_Rendered_Then_TheBurgerIconIsShown", () => {
        const {container} = render(<NavBarMobileView navigations={navigations}/>);

        expect(container.querySelector('svg[data-icon="bars"]')).toBeInTheDocument();
    });

    it("Given_TheClosedMenu_When_TheMenuButtonIsClicked_Then_TheDrawerOpens", () => {
        const {container} = render(<NavBarMobileView navigations={navigations}/>);
        fireEvent.click(menuToggle());

        expect(drawer(container)).toHaveClass("bg-stone-200");
    });

    it("Given_TheClosedMenu_When_TheMenuButtonIsClicked_Then_TheCloseIconIsShown", () => {
        const {container} = render(<NavBarMobileView navigations={navigations}/>);
        fireEvent.click(menuToggle());

        expect(container.querySelector('svg[data-icon="xmark"]')).toBeInTheDocument();
    });

    it("Given_TheOpenMenu_When_TheMenuButtonIsClickedAgain_Then_TheDrawerCloses", () => {
        const {container} = render(<NavBarMobileView navigations={navigations}/>);
        fireEvent.click(menuToggle());
        fireEvent.click(menuToggle());

        expect(drawer(container)).toHaveClass("left-[-100%]");
    });

    it("Given_TheOpenMenu_When_ADrawerLinkIsClicked_Then_TheDrawerCloses", () => {
        const {container} = render(<NavBarMobileView navigations={navigations}/>);
        fireEvent.click(menuToggle());
        fireEvent.click(screen.getByRole("link", {name: "Contact"}));

        expect(drawer(container)).toHaveClass("left-[-100%]");
    });
});
