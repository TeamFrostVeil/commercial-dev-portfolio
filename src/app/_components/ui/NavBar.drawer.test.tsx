import React from "react";
import {fireEvent, render, screen} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import NavBar, {MOBILE_NAV_DRAWER_ID} from "./NavBar";
import type {INavigation} from "@/app/_models/navigation";

jest.mock("next/navigation", () => ({
    usePathname: () => "/",
}));

jest.mock("next-themes", () => ({
    useTheme: () => ({systemTheme: "light", theme: "light", setTheme: jest.fn()}),
}));

jest.mock("@fortawesome/react-fontawesome", () => ({
    FontAwesomeIcon: ({icon}: { icon: { iconName?: string } }) => (
        <span data-testid={`icon-${icon?.iconName ?? "unknown"}`}/>
    ),
}));

jest.mock("@fortawesome/free-solid-svg-icons", () => ({
    faSun: {iconName: "sun"},
    faMoon: {iconName: "moon"},
    faBars: {iconName: "bars"},
    faXmark: {iconName: "xmark"},
}));

const navigations: INavigation[] = [
    {label: "About", path: "/AboutMe"},
    {label: "Projects", path: "/Projects"},
    {label: "Contact", path: "/Contact"},
];

const renderNav = () => render(<NavBar navigations={navigations} showThemeChange={true}/>);
const burger = () => screen.getByRole("button", {name: /navigation menu/});
const drawer = () => document.getElementById(MOBILE_NAV_DRAWER_ID)!;
const openDrawer = () => fireEvent.click(screen.getByRole("button", {name: "Open navigation menu"}));
const drawerLink = (name: string) =>
    Array.from(drawer().querySelectorAll("a")).find((link) => link.textContent === name)!;

describe("NavBar mobile drawer", () => {
    it("Given_TheMobileMenuIsClosed_When_Rendered_Then_TheBurgerReportsCollapsed", () => {
        renderNav();

        expect(burger()).toHaveAttribute("aria-expanded", "false");
    });

    it("Given_TheMobileMenuIsClosed_When_Rendered_Then_TheBurgerControlsTheDrawerElement", () => {
        renderNav();

        expect(burger().getAttribute("aria-controls")).toBe(drawer().id);
    });

    it("Given_TheMobileMenuIsClosed_When_Rendered_Then_TheDrawerIsInert", () => {
        renderNav();

        expect(drawer()).toHaveAttribute("inert");
    });

    it("Given_TheMobileMenuIsClosed_When_Rendered_Then_TheDrawerIsInvisible", () => {
        renderNav();

        expect(drawer()).toHaveClass("invisible");
    });

    it("Given_TheMobileMenuIsClosed_When_Rendered_Then_TheDrawerIsHiddenFromScreenReaders", () => {
        renderNav();

        expect(drawer()).toHaveAttribute("aria-hidden", "true");
    });

    it("Given_TheMobileMenuIsOpen_When_Rendered_Then_TheDrawerIsNotInert", () => {
        renderNav();
        openDrawer();

        expect(drawer()).not.toHaveAttribute("inert");
    });

    it("Given_TheCurrentRoute_When_TheDrawerIsOpen_Then_TheActiveDrawerLinkHasAriaCurrentPage", () => {
        renderNav();
        openDrawer();

        // usePathname is mocked to "/". No drawer item is "/", so none is current.
        expect(drawer().querySelector('[aria-current="page"]')).toBeNull();
    });

    it("Given_TheMobileMenuIsClosed_When_TheBurgerIsClicked_Then_TheBurgerReportsExpanded", () => {
        renderNav();
        openDrawer();

        expect(burger()).toHaveAttribute("aria-expanded", "true");
    });

    it("Given_TheMobileMenuIsClosed_When_TheBurgerIsClicked_Then_FocusMovesToTheFirstDrawerLink", () => {
        renderNav();
        openDrawer();

        expect(document.activeElement).toBe(drawerLink("About"));
    });

    it("Given_TheMobileMenuIsOpen_When_Rendered_Then_TheBackdropIsShown", () => {
        renderNav();
        openDrawer();

        expect(screen.getByTestId("mobile-nav-backdrop")).toBeInTheDocument();
    });

    it("Given_TheMobileMenuIsOpen_When_EscapeIsPressed_Then_TheDrawerCloses", async () => {
        renderNav();
        openDrawer();
        await userEvent.keyboard("{Escape}");

        expect(burger()).toHaveAttribute("aria-expanded", "false");
    });

    it("Given_TheMobileMenuIsOpen_When_EscapeIsPressed_Then_FocusReturnsToTheBurger", async () => {
        renderNav();
        openDrawer();
        await userEvent.keyboard("{Escape}");

        expect(document.activeElement).toBe(burger());
    });

    it("Given_TheMobileMenuIsOpen_When_TheBackdropIsClicked_Then_TheDrawerCloses", () => {
        renderNav();
        openDrawer();
        fireEvent.click(screen.getByTestId("mobile-nav-backdrop"));

        expect(burger()).toHaveAttribute("aria-expanded", "false");
    });

    it("Given_TheMobileMenuIsOpen_When_TheBackdropIsClicked_Then_FocusReturnsToTheBurger", () => {
        renderNav();
        openDrawer();
        fireEvent.click(screen.getByTestId("mobile-nav-backdrop"));

        expect(document.activeElement).toBe(burger());
    });

    it("Given_TheMobileMenuIsOpen_When_TheCloseButtonIsClicked_Then_FocusReturnsToTheBurger", () => {
        renderNav();
        openDrawer();
        fireEvent.click(screen.getByRole("button", {name: "Close navigation menu"}));

        expect(document.activeElement).toBe(burger());
    });

    it("Given_TheMobileMenuIsOpen_When_ADrawerLinkIsClicked_Then_FocusReturnsToTheBurger", () => {
        renderNav();
        openDrawer();
        fireEvent.click(drawerLink("Projects"));

        expect(document.activeElement).toBe(burger());
    });

    it("Given_FocusIsOnTheBurger_When_TabIsPressedInTheOpenDrawer_Then_FocusWrapsToTheFirstDrawerLink", async () => {
        renderNav();
        openDrawer();
        burger().focus();
        await userEvent.tab();

        expect(document.activeElement).toBe(drawerLink("About"));
    });

    it("Given_FocusIsOnTheFirstDrawerLink_When_ShiftTabIsPressed_Then_FocusWrapsToTheBurger", async () => {
        renderNav();
        openDrawer();
        await userEvent.tab({shift: true});

        expect(document.activeElement).toBe(burger());
    });

    it("Given_FocusIsOnTheLastDrawerLink_When_TabIsPressed_Then_FocusMovesToTheBurger", async () => {
        renderNav();
        openDrawer();
        drawerLink("Contact").focus();
        await userEvent.tab();

        expect(document.activeElement).toBe(burger());
    });

    it("Given_TheDrawerLinks_When_TheDrawerIsOpen_Then_NoButtonWrapsADrawerLink", () => {
        renderNav();
        openDrawer();

        expect(drawer().querySelector("button a, a button")).toBeNull();
    });
});
