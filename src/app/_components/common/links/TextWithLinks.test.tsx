import React from "react";
import {render, screen} from "@testing-library/react";
import TextWithLink from "./TextWithLinks";

describe("TextWithLink", () => {
    it("Given_TextAndALink_When_Rendered_Then_TheLinkIsNamedAfterTheLinkText", () => {
        render(<TextWithLink text="Read more at " url="/docs" urlText="the docs"/>);

        expect(screen.getByRole("link", {name: "the docs"})).toBeInTheDocument();
    });

    it("Given_AUrl_When_Rendered_Then_TheLinkPointsToIt", () => {
        render(<TextWithLink text="Read more at " url="/docs" urlText="the docs"/>);

        expect(screen.getByRole("link", {name: "the docs"})).toHaveAttribute("href", "/docs");
    });

    it("Given_TextAndALink_When_Rendered_Then_TheParagraphReadsAsOneSentence", () => {
        render(<TextWithLink text="Read more at " url="/docs" urlText="the docs"/>);

        expect(screen.getByRole("paragraph")).toHaveTextContent(/^Read more at the docs\.$/);
    });
});
