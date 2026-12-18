import React from "react";
import {renderToString} from "react-dom/server";
import {render} from "@testing-library/react";
import NavBar from "./NavBar";

jest.mock("next-themes", () => ({
    useTheme: () => ({systemTheme: "dark", theme: "dark", setTheme: jest.fn()}),
}));

jest.mock("@fortawesome/react-fontawesome", () => ({
    FontAwesomeIcon: ({icon, className}: { icon: { iconName?: string }; className?: string }) => (
        <span data-testid={"icon-" + (icon?.iconName ?? "unknown")} className={className}/>
    ),
}));

jest.mock("@fortawesome/free-solid-svg-icons", () => ({
    faSun: {iconName: "sun"},
    faMoon: {iconName: "moon"},
}));

describe("NavBar theme toggle", () => {
    it("Given_ServerRendering_When_TheNavBarIsRendered_Then_TheThemeIconIsAHiddenPlaceholder", () => {
        const html = renderToString(<NavBar navigations={[]} showThemeChange/>);

        expect(html).toContain("invisible");
    });

    it("Given_TheBrowserAfterMount_When_TheNavBarIsRenderedInDarkTheme_Then_TheSunIconIsShown", () => {
        const {getByTestId} = render(<NavBar navigations={[]} showThemeChange/>);

        expect(getByTestId("icon-sun")).toBeInTheDocument();
    });
});
