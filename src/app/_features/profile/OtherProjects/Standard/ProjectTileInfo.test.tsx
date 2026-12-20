import React from "react";
import {render, screen} from "@testing-library/react";
import ProjectTileInfo from "./ProjectTileInfo";
import {faGithub} from "@fortawesome/free-brands-svg-icons";
import type {IProjectInfo} from "@/app/_models/user";

const project: IProjectInfo = {
    id: "p1",
    title: "Project one",
    description: "What it does",
    toolList: [],
    urlList: [{name: "github", url: "https://github.com/example/p1", icon: faGithub}],
    images: [],
};

describe("ProjectTileInfo", () => {
    it("Given_AProject_When_Rendered_Then_TheTitleIsShown", () => {
        render(<ProjectTileInfo project={project}/>);

        expect(screen.getByRole("heading", {name: "Project one"})).toBeInTheDocument();
    });

    it("Given_AProject_When_Rendered_Then_TheDescriptionIsShown", () => {
        render(<ProjectTileInfo project={project}/>);

        expect(screen.getByText("What it does")).toBeInTheDocument();
    });

    it("Given_AProjectUrl_When_Rendered_Then_TheLinkUsesIt", () => {
        render(<ProjectTileInfo project={project}/>);

        expect(screen.getByRole("link")).toHaveAttribute("href", "https://github.com/example/p1");
    });

    it("Given_AProjectWithoutUrls_When_Rendered_Then_NoLinkIsShown", () => {
        render(<ProjectTileInfo project={{...project, urlList: []}}/>);

        expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });

    it("Given_AProjectWithoutUrls_When_Rendered_Then_TheDescriptionIsStillShown", () => {
        render(<ProjectTileInfo project={{...project, urlList: []}}/>);

        expect(screen.getByText("What it does")).toBeInTheDocument();
    });
});
