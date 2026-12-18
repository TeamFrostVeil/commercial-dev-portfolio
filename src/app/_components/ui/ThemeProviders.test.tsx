import React from "react";
import {render, screen} from "@testing-library/react";
import ThemeProviders from "./ThemeProviders";

describe("ThemeProviders", () => {
    beforeAll(() => {
        Object.defineProperty(window, "matchMedia", {
            writable: true,
            value: (query: string) => ({
                matches: false,
                media: query,
                addEventListener: jest.fn(),
                removeEventListener: jest.fn(),
                addListener: jest.fn(),
                removeListener: jest.fn(),
            }),
        });
    });

    it("Given_ChildContent_When_Rendered_Then_TheChildContentIsShown", () => {
        render(<ThemeProviders><p>page content</p></ThemeProviders>);

        expect(screen.getByText("page content")).toBeInTheDocument();
    });
});
