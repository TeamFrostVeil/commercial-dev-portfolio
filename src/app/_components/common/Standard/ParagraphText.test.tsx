import React from "react";
import {render, screen} from "@testing-library/react";
import ParagraphText from "./ParagraphText";

describe("ParagraphText", () => {
    it("Given_Text_When_Rendered_Then_TheTextIsShownAsAParagraph", () => {
        render(<ParagraphText text="Help"/>);

        expect(screen.getByRole("paragraph")).toHaveTextContent(/^Help$/);
    });
});
