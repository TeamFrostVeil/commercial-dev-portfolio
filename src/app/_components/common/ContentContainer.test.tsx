import React from "react";
import {render, screen} from "@testing-library/react";
import ContentContainer from "./ContentContainer";

describe("ContentContainer", () => {
    it("Given_ATitle_When_Rendered_Then_TheTitleIsShownAsAHeading", () => {
        render(<ContentContainer title="Help" id="Test_id"><p>Test</p></ContentContainer>);

        expect(screen.getByRole("heading", {level: 1, name: "Help"})).toBeInTheDocument();
    });

    it("Given_Children_When_Rendered_Then_TheChildrenAreShown", () => {
        render(<ContentContainer title="Help" id="Test_id"><p>Test</p></ContentContainer>);

        expect(screen.getByText("Test")).toBeInTheDocument();
    });

    it("Given_AnId_When_Rendered_Then_TheSectionHasThatId", () => {
        const {container} = render(<ContentContainer id="Test_id"><p>Test</p></ContentContainer>);

        expect(container.querySelector("section")).toHaveAttribute("id", "Test_id");
    });

    it("Given_NoTitle_When_Rendered_Then_NoHeadingIsShown", () => {
        render(<ContentContainer id="Test_id"><p>Test</p></ContentContainer>);

        expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    });
});
