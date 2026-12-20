import React from "react";
import {render, screen} from "@testing-library/react";
import ProjectInfoToolList from "./ProjectInfoToolList";

const toolList = ["React", "TypeScript", "Tailwind CSS"];

describe("ProjectInfoToolList", () => {
    it("Given_Tools_When_Rendered_Then_EveryToolIsListedInOrder", () => {
        render(<ProjectInfoToolList toolList={toolList}/>);

        expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(toolList);
    });
});
