import React from "react";
import {render, screen} from "@testing-library/react";
import Skills from "./Skills";

describe("Skills", () => {
    it("Given_TitleAndSkills_When_Rendered_Then_DisplaysSkillItems", () => {
        render(<Skills title="Languages" skills={["TypeScript", "C#"]}/>);

        expect(screen.getByText("TypeScript")).toBeInTheDocument();
    });

    it("Given_TitleAndSkills_When_Rendered_Then_DisplaysHeading", () => {
        render(<Skills title="Languages" skills={["TypeScript", "C#"]}/>);

        expect(screen.getByRole("heading", {name: "Languages:"})).toBeInTheDocument();
    });
});
