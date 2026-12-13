import React from "react";
import {render, screen} from "@testing-library/react";
import OtherProjectsMobileView from "./OtherProjectsMobileView";

describe("OtherProjectsMobileView", () => {
    it("Given_TheMobileView_When_Rendered_Then_TheUnderConstructionNoteIsShown", () => {
        render(<OtherProjectsMobileView projectWorks={[]}/>);

        expect(screen.getByRole("heading", {name: /Under Construction/})).toBeInTheDocument();
    });
});
