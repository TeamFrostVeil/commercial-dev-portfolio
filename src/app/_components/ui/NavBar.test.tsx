import React from "react";
import {fireEvent, render, screen} from "@testing-library/react";
import NavBar from "./NavBar";
import type {INavigation} from "@/app/_models/navigation";

let mockPathname = "/";
jest.mock("next/navigation", () => ({
    usePathname: () => mockPathname,
}));

const setTheme = jest.fn();
let themeMock: { systemTheme?: string; theme?: string; setTheme: jest.Mock } = {
    systemTheme: "light",
    theme: "light",
    setTheme,
};

jest.mock("next-themes", () => ({
    useTheme: () => themeMock,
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

describe("NavBar", () => {
    beforeEach(() => {
        mockPathname = "/";
        setTheme.mockReset();
        themeMock = {systemTheme: "light", theme: "light", setTheme};
    });

    it("Given_NavigationItems_When_Rendered_Then_RendersSingleLinkPerItemWhenMenuClosed", () => {
        render(<NavBar navigations={navigations} showThemeChange={true}/>);

        expect(screen.getAllByRole("link", {name: "Projects"})).toHaveLength(1);
    });

    it("Given_ActiveRoute_When_Rendered_Then_MarksActiveLinkWithAriaCurrentPage", () => {
        mockPathname = "/Projects";
        render(<NavBar navigations={navigations} showThemeChange={true}/>);

        expect(screen.getByRole("link", {name: "Projects"})).toHaveAttribute("aria-current", "page");
    });

    it("Given_InactiveRoute_When_Rendered_Then_OmitsAriaCurrentOnOtherLinks", () => {
        mockPathname = "/Projects";
        render(<NavBar navigations={navigations} showThemeChange={true}/>);

        expect(screen.getByRole("link", {name: "About"})).not.toHaveAttribute("aria-current");
    });

    it("Given_LightTheme_When_ThemeButtonClicked_Then_SwitchesToDarkTheme", () => {
        render(<NavBar navigations={navigations} showThemeChange={true}/>);

        fireEvent.click(screen.getByRole("button", {name: "Switch to dark mode"}));

        expect(setTheme).toHaveBeenCalledWith("dark");
    });

    it("Given_DarkTheme_When_ThemeButtonClicked_Then_SwitchesToLightTheme", () => {
        themeMock = {systemTheme: "dark", theme: "dark", setTheme};
        render(<NavBar navigations={navigations} showThemeChange={true}/>);

        fireEvent.click(screen.getByRole("button", {name: "Switch to light mode"}));

        expect(setTheme).toHaveBeenCalledWith("light");
    });

    it("Given_ShowThemeChangeFalse_When_Rendered_Then_OmitsThemeToggleButton", () => {
        render(<NavBar navigations={navigations} showThemeChange={false}/>);

        expect(screen.queryByRole("button", {name: /Switch to/i})).not.toBeInTheDocument();
    });

    it("Given_MobileMenuClosed_When_ToggleClicked_Then_OpensMobileMenu", () => {
        render(<NavBar navigations={navigations} showThemeChange={true}/>);

        fireEvent.click(screen.getByRole("button", {name: "Open navigation menu"}));

        expect(screen.getByRole("button", {name: "Close navigation menu"})).toHaveAttribute("aria-expanded", "true");
    });

    it("Given_MobileMenuOpen_When_MobileLinkClicked_Then_ClosesMobileMenu", () => {
        render(<NavBar navigations={navigations} showThemeChange={true}/>);

        fireEvent.click(screen.getByRole("button", {name: "Open navigation menu"}));
        const aboutLinks = screen.getAllByRole("link", {name: "About"});
        fireEvent.click(aboutLinks[aboutLinks.length - 1]);

        expect(screen.getByRole("button", {name: "Open navigation menu"})).toHaveAttribute("aria-expanded", "false");
    });
});
