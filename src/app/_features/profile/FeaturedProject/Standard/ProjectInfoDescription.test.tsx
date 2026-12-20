import React from "react";
import {render, screen} from "@testing-library/react";
import ProjectInfoDescription from "./ProjectInfoDescription";

describe("ProjectInfoDescription", () => {
    it("Given_ADescription_When_Rendered_Then_TheDescriptionIsShown", () => {
        render(<ProjectInfoDescription description="This is a project description"/>);

        expect(screen.getByText("This is a project description")).toBeInTheDocument();
    });
});
