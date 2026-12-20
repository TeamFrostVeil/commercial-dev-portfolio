import React from "react";
import {render, screen} from "@testing-library/react";
import ProjectInfoLinks from "./ProjectInfoLinks";
import type {IUrl} from "@/app/_models/user";
import {faGithub} from "@fortawesome/free-brands-svg-icons";

const urlList: IUrl[] = [
    {name: "GitHub", url: "https://github.com", icon: faGithub},
];

describe("ProjectInfoLinks", () => {
    it("Given_OneUrl_When_Rendered_Then_OneLinkIsShown", () => {
        render(<ProjectInfoLinks urlList={urlList} projectTitle="Project one"/>);

        expect(screen.getAllByRole("link")).toHaveLength(1);
    });

    it("Given_OneUrl_When_Rendered_Then_TheLinkPointsToIt", () => {
        render(<ProjectInfoLinks urlList={urlList} projectTitle="Project one"/>);

        expect(screen.getByRole("link")).toHaveAttribute("href", "https://github.com");
    });
});
