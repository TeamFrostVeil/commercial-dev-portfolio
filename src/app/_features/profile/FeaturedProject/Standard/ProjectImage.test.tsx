import React from "react";
import {render, screen} from "@testing-library/react";
import ProjectImage from "./ProjectImage";

describe("ProjectImage", () => {
    it("Given_AnImage_When_Rendered_Then_TheAltTextIsShown", () => {
        render(<ProjectImage image={{image: {src: "/shot.png", width: 10, height: 10}, alt: "Project shot"}}/>);

        expect(screen.getByAltText("Project shot")).toBeInTheDocument();
    });
});
