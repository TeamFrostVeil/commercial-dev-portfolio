import React from "react";
import {render, screen} from "@testing-library/react";
import ProjectInfoHeader from "./ProjectInfoHeader";

describe("ProjectInfoHeader", () => {
    it("Given_ATitle_When_Rendered_Then_TheTitleIsShownAsAHeading", () => {
        render(<ProjectInfoHeader title="Project Header Title"/>);

        expect(screen.getByRole("heading", {name: "Project Header Title"})).toBeInTheDocument();
    });
});
