import React from "react";
import {render, screen} from "@testing-library/react";
import Headline from "./Headline";
import {siteConfig} from "@/site.config";
import type {IProfile, IProjectInfo} from "@/app/_models/user";

const mockProfile: IProfile = {
    name: "Jane Doe",
    headline: "Full Stack Engineer",
    quickDescription: "TypeScript & .NET",
    workStatus: {contract: true, fullTime: false, notOpen: false},
    profileURL: "https://example.com",
    logo: {image: "/logo.png", alt: "Logo"},
};

const mockProjects: IProjectInfo[] = [
    {
        id: "p1",
        slug: "featured-app",
        title: "Featured App",
        description: "A unified featured project.",
        images: [{image: "/p1.png", alt: "Featured App screenshot"}],
        toolList: ["Next.js", "TypeScript"],
        urlList: [],
    },
];

describe("Headline", () => {
    const originalProjects = siteConfig.sections.projects;

    afterEach(() => {
        siteConfig.sections.projects = originalProjects;
    });

    it("Given_ProjectsEnabled_When_Rendered_Then_DisplaysFeaturedProject", () => {
        siteConfig.sections.projects = true;
        render(<Headline headLine={mockProfile} featuredProject={mockProjects}/>);

        expect(screen.getByRole("heading", {name: "Featured App"})).toBeInTheDocument();
    });

    it("Given_ProjectsDisabled_When_Rendered_Then_OmitsFeaturedProject", () => {
        siteConfig.sections.projects = false;
        render(<Headline headLine={mockProfile} featuredProject={mockProjects}/>);

        expect(screen.queryByRole("heading", {name: "Featured App"})).not.toBeInTheDocument();
    });
});
