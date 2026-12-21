import React from "react";
import {render, screen} from "@testing-library/react";
import ProjectTile from "./ProjectTile";
import type {IProjectInfo} from "@/app/_models/user";

const project: IProjectInfo = {
    id: "p1",
    slug: "project-one",
    title: "Project one",
    description: "What it does",
    toolList: [],
    urlList: [],
    images: [{image: {src: "/tile.png", width: 10, height: 10}, alt: "Tile picture"}],
};

describe("ProjectTile", () => {
    it("Given_AProject_When_Rendered_Then_TheFirstImageIsShown", () => {
        render(<ProjectTile project={project}/>);

        expect(screen.getByAltText("Tile picture")).toBeInTheDocument();
    });

    it("Given_AProject_When_Rendered_Then_TheProjectInfoIsShown", () => {
        render(<ProjectTile project={project}/>);

        expect(screen.getByRole("heading", {name: "Project one"})).toBeInTheDocument();
    });
});
