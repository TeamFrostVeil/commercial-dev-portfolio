import React from "react";
import {render, screen} from "@testing-library/react";
import LinkText from "./LinkText";

describe("LinkText", () => {
    it("Given_LinkText_When_Rendered_Then_TheLinkIsNamedAfterIt", () => {
        render(<LinkText url="/test-url" urlText="Test Link"/>);

        expect(screen.getByRole("link", {name: "Test Link"})).toBeInTheDocument();
    });

    it("Given_AUrl_When_Rendered_Then_TheLinkPointsToIt", () => {
        render(<LinkText url="/test-url" urlText="Test Link"/>);

        expect(screen.getByRole("link", {name: "Test Link"})).toHaveAttribute("href", "/test-url");
    });

    it("Given_NoLinkText_When_Rendered_Then_TheLinkShowsTheFallbackText", () => {
        render(<LinkText url="/test-url"/>);

        expect(screen.getByRole("link", {name: "no text"})).toBeInTheDocument();
    });

    it("Given_NoUrlAndNoLinkText_When_Rendered_Then_NothingIsShown", () => {
        const {container} = render(<LinkText/>);

        expect(container).toBeEmptyDOMElement();
    });

    it("Given_ABlankUrlAndBlankLinkText_When_Rendered_Then_NothingIsShown", () => {
        const {container} = render(<LinkText url="   " urlText="  "/>);

        expect(container).toBeEmptyDOMElement();
    });

    it("Given_LinkTextWithoutAUrl_When_Rendered_Then_TheTextIsShownInASpan", () => {
        const {container} = render(<LinkText urlText="Plain text"/>);

        expect(container.querySelector("span")).toHaveTextContent(/^Plain text$/);
    });

    it("Given_LinkTextWithoutAUrl_When_Rendered_Then_NoLinkIsShown", () => {
        render(<LinkText urlText="Plain text"/>);

        expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });

    it("Given_LinkTextWithABlankUrl_When_Rendered_Then_NoAnchorIsShown", () => {
        const {container} = render(<LinkText url="  " urlText="Plain text"/>);

        expect(container.querySelector("a")).toBeNull();
    });
});
