import React from "react";
import {fireEvent, render, screen} from "@testing-library/react";
import ErrorPage from "./error";
import {siteConfig} from "@/site.config";

const renderError = (reset = jest.fn()) => {
    render(<ErrorPage error={new Error("boom")} reset={reset}/>);
    return reset;
};

describe("ErrorPage", () => {
    it("Given_TheErrorPage_When_Rendered_Then_TheErrorMessageIsShown", () => {
        renderError();

        expect(screen.getByRole("heading", {level: 1})).toHaveTextContent("Something went wrong.");
    });

    it("Given_TheErrorPage_When_Rendered_Then_TheBodyTextIsShown", () => {
        renderError();

        expect(screen.getByText("Try again, or head back home.")).toBeInTheDocument();
    });

    it("Given_TheErrorPage_When_Rendered_Then_TheSiteLogoIsShown", () => {
        renderError();

        expect(screen.getByAltText(siteConfig.site.logo.alt)).toBeInTheDocument();
    });

    it("Given_TheErrorPage_When_Rendered_Then_TheTryAgainButtonIsShown", () => {
        renderError();

        expect(screen.getByRole("button", {name: "Try again"})).toBeInTheDocument();
    });

    it("Given_TheErrorPage_When_TryAgainIsClicked_Then_ResetIsCalledOnce", () => {
        const reset = renderError();

        fireEvent.click(screen.getByRole("button", {name: "Try again"}));

        expect(reset).toHaveBeenCalledTimes(1);
    });

    it("Given_TheErrorPage_When_Rendered_Then_TheHomeLinkPointsToHome", () => {
        renderError();

        expect(screen.getByRole("link", {name: "Back to home"})).toHaveAttribute("href", "/");
    });
});
