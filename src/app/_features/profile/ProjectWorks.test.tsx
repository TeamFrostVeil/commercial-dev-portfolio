import React from "react";
import {render, screen} from "@testing-library/react";
import ProjectWorks from "./ProjectWorks";
import type {IUserData} from "@/app/_models/user";

const mockUserData = {
    projects: [
        {
            id: "feat-1",
            slug: "main-showcase",
            title: "Main Showcase",
            description: "Primary project description.",
            images: [{image: "/feat.png", alt: "Main Showcase image"}],
            toolList: ["React"],
            urlList: [],
        },
    ],
    subprojects: [
        {
            id: "sub-1",
            slug: "side-utility",
            title: "Side Utility",
            description: "Secondary project description.",
            images: [{image: "/sub.png", alt: "Side Utility image"}],
            toolList: ["Node.js"],
            urlList: [],
        },
    ],
} as unknown as IUserData;

describe("ProjectWorks", () => {
    it("Given_Projects_When_Rendered_Then_RendersFeaturedProjectOnce", () => {
        render(<ProjectWorks userData={mockUserData}/>);

        expect(screen.getAllByRole("heading", {name: "Main Showcase"})).toHaveLength(1);
    });

    it("Given_Subprojects_When_Rendered_Then_RendersOtherProjectsOnce", () => {
        render(<ProjectWorks userData={mockUserData}/>);

        expect(screen.getAllByRole("heading", {name: "Side Utility"})).toHaveLength(1);
    });

    it("Given_FeaturedProject_When_Rendered_Then_LinksToItsCaseStudyPage", () => {
        render(<ProjectWorks userData={mockUserData}/>);

        expect(screen.getByRole("link", {name: "Read case study for Main Showcase"}))
            .toHaveAttribute("href", "/Projects/main-showcase");
    });

    it("Given_OtherProject_When_Rendered_Then_LinksToItsCaseStudyPage", () => {
        render(<ProjectWorks userData={mockUserData}/>);

        expect(screen.getByRole("link", {name: "Read case study for Side Utility"}))
            .toHaveAttribute("href", "/Projects/side-utility");
    });
});
