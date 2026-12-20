import React from "react";
import {renderToString} from "react-dom/server";
import {render, screen} from "@testing-library/react";
import NavBar from "./NavBar";

jest.mock("next-themes", () => ({
    useTheme: () => ({systemTheme: "dark", theme: "dark", setTheme: jest.fn()}),
}));

describe("NavBar theme toggle", () => {
    it("Given_ServerRendering_When_TheNavBarIsRendered_Then_NoThemeToggleIsExposedToAssistiveTech", () => {
        const html = renderToString(<NavBar navigations={[]} showThemeChange/>);
        const server = document.createElement("div");
        server.innerHTML = html;

        expect(server.querySelector("button[aria-label^='Switch to']")).toBeNull();
    });

    it("Given_TheBrowserAfterMount_When_TheNavBarIsRenderedInDarkTheme_Then_TheToggleOffersLightMode", () => {
        render(<NavBar navigations={[]} showThemeChange/>);

        expect(screen.getByRole("button", {name: "Switch to light mode"})).toBeInTheDocument();
    });
});
