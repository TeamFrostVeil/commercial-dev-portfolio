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

        expect(screen.getByRole("heading", {name: "Languages"})).toBeInTheDocument();
    });

    it("Given_TitleAndSkills_When_Rendered_Then_GroupHeadingIsLevelThree", () => {
        render(<Skills title="Languages" skills={["TypeScript"]}/>);

        expect(screen.getByRole("heading", {name: "Languages", level: 3})).toBeInTheDocument();
    });

    it("Given_EmptySkills_When_Rendered_Then_NothingIsRendered", () => {
        const {container} = render(<Skills title="Frameworks" skills={[]}/>);

        expect(container).toBeEmptyDOMElement();
    });

    it("Given_UndefinedSkills_When_Rendered_Then_NothingIsRendered", () => {
        const {container} = render(<Skills title="Frameworks"/>);

        expect(container).toBeEmptyDOMElement();
    });
});
