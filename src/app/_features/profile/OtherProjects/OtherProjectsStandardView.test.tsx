import React from "react";
import {render, screen} from "@testing-library/react";
import OtherProjectsStandardView from "./OtherProjectsStandardView";
import type {IProjectInfo} from "@/app/_models/user";

jest.mock("./Standard/ProjectTile", () => ({
    __esModule: true,
    default: ({project}: { project: IProjectInfo }) => <p>tile {project.title}</p>,
}));

const projects = [
    {id: "p1", title: "One"},
    {id: "p2", title: "Two"},
] as IProjectInfo[];

describe("OtherProjectsStandardView", () => {
    it("Given_TwoProjects_When_Rendered_Then_TwoTilesAreShown", () => {
        render(<OtherProjectsStandardView projectWorks={projects}/>);

        expect(screen.getAllByText(/^tile /)).toHaveLength(2);
    });

    it("Given_NoProjects_When_Rendered_Then_NoTilesAreShown", () => {
        render(<OtherProjectsStandardView projectWorks={[]}/>);

        expect(screen.queryByText(/^tile /)).not.toBeInTheDocument();
    });
});
