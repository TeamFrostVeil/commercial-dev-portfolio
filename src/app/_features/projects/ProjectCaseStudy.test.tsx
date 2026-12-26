import React from "react";
import {fireEvent, render, screen} from "@testing-library/react";
import type {IProjectInfo} from "@/app/_models/user";
import ProjectCaseStudy from "./ProjectCaseStudy";
import ProjectCaseStudyActions from "./ProjectCaseStudyActions";
import ProjectCaseStudyBody from "./ProjectCaseStudyBody";
import ProjectHeroMedia from "./ProjectHeroMedia";
import ProjectAdjacentNav from "./ProjectAdjacentNav";

const fullProject: IProjectInfo = {
    id: "p1",
    slug: "fintech-app",
    title: "Personal Fintech App",
    description: "Portfolio allocation tool.",
    toolList: ["Flask", "React TS"],
    urlList: [],
    images: [{image: {src: "/hero.png", width: 800, height: 500}, alt: "Hero screenshot"}],
    caseStudy: {
        problem: "Spreadsheets were error-prone.",
        approach: "Built a Flask API and React UI.",
        highlights: ["Pure allocation engine"],
        results: ["Cut modeling time to two minutes"],
        liveUrl: "https://demo.example.com",
        codeUrl: "https://github.com/example/fintech",
        links: [{label: "API Docs", url: "https://docs.example.com"}],
        screenshots: [{image: {src: "/shot.png", width: 800, height: 500}, alt: "Allocation dashboard"}],
    },
};

const prevProject: IProjectInfo = {
    ...fullProject,
    id: "p0",
    slug: "prev-project",
    title: "Previous Project",
};

const nextProject: IProjectInfo = {
    ...fullProject,
    id: "p2",
    slug: "next-project",
    title: "Next Project",
};

describe("ProjectCaseStudy", () => {
    it("Given_AProject_When_Rendered_Then_BackToProjectsLinkPointsToProjects", () => {
        render(<ProjectCaseStudy project={fullProject} previous={null} next={nextProject}/>);

        expect(screen.getByRole("link", {name: "← Back to Projects"})).toHaveAttribute("href", "/Projects");
    });

    it("Given_AProject_When_Rendered_Then_ExactlyOneH1DisplaysTheProjectTitle", () => {
        render(<ProjectCaseStudy project={fullProject} previous={null} next={null}/>);

        expect(screen.getByRole("heading", {level: 1, name: "Personal Fintech App"})).toBeInTheDocument();
    });

    it("Given_AProjectWithTools_When_Rendered_Then_StackPillsAreDisplayed", () => {
        render(<ProjectCaseStudy project={fullProject} previous={null} next={null}/>);

        expect(screen.getByText("Flask")).toBeInTheDocument();
    });
});

describe("ProjectCaseStudyActions", () => {
    it("Given_LiveDemoUrl_When_Rendered_Then_LiveDemoButtonOpensInNewTab", () => {
        render(<ProjectCaseStudyActions project={fullProject}/>);

        expect(screen.getByRole("link", {name: "Live Demo ↗"})).toHaveAttribute("target", "_blank");
    });

    it("Given_CodeUrl_When_Rendered_Then_ViewCodeButtonHasNoopenerNoreferrer", () => {
        render(<ProjectCaseStudyActions project={fullProject}/>);

        expect(screen.getByRole("link", {name: "View Code ↗"})).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("Given_ExtraLinks_When_Rendered_Then_ExtraLinkButtonIsShown", () => {
        render(<ProjectCaseStudyActions project={fullProject}/>);

        expect(screen.getByRole("link", {name: "API Docs ↗"})).toHaveAttribute("href", "https://docs.example.com");
    });

    it("Given_NoLinks_When_Rendered_Then_NothingIsRendered", () => {
        const {container} = render(
            <ProjectCaseStudyActions project={{...fullProject, urlList: [], caseStudy: undefined}}/>,
        );

        expect(container.firstChild).toBeNull();
    });
});

describe("ProjectHeroMedia", () => {
    it("Given_NoImages_When_Rendered_Then_NothingIsRendered", () => {
        const {container} = render(<ProjectHeroMedia images={[]}/>);

        expect(container.firstChild).toBeNull();
    });

    it("Given_ASingleImage_When_Rendered_Then_NoCarouselButtonsAreShown", () => {
        render(<ProjectHeroMedia images={fullProject.images}/>);

        expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("Given_MultipleImages_When_NextButtonIsClicked_Then_SecondImageIsDisplayed", () => {
        render(
            <ProjectHeroMedia
                images={[
                    {image: "/one.png", alt: "First slide"},
                    {image: "/two.png", alt: "Second slide"},
                ]}
            />,
        );

        fireEvent.click(screen.getByRole("button", {name: "Next image for Project"}));

        expect(screen.getByAltText("Second slide")).toBeInTheDocument();
    });

    it("Given_MultipleImages_When_ArrowLeftKeyIsPressed_Then_WrapsToLastImage", () => {
        render(
            <ProjectHeroMedia
                images={[
                    {image: "/one.png", alt: "First slide"},
                    {image: "/two.png", alt: "Second slide"},
                ]}
            />,
        );

        fireEvent.keyDown(screen.getByRole("region"), {key: "ArrowLeft"});

        expect(screen.getByAltText("Second slide")).toBeInTheDocument();
    });

    it("Given_MultipleImages_When_ArrowRightKeyIsPressed_Then_AdvancesToNextImage", () => {
        render(
            <ProjectHeroMedia
                images={[
                    {image: "/one.png", alt: "First slide"},
                    {image: "/two.png", alt: "Second slide"},
                ]}
            />,
        );

        fireEvent.keyDown(screen.getByRole("region"), {key: "ArrowRight"});

        expect(screen.getByAltText("Second slide")).toBeInTheDocument();
    });

    it("Given_MultipleImages_When_DotIndicatorIsClicked_Then_SelectedImageIsShown", () => {
        render(
            <ProjectHeroMedia
                images={[
                    {image: "/one.png", alt: "First slide"},
                    {image: "/two.png", alt: "Second slide"},
                ]}
            />,
        );

        fireEvent.click(screen.getByRole("button", {name: "Go to image 2 for Project"}));

        expect(screen.getByAltText("Second slide")).toBeInTheDocument();
    });
});

describe("ProjectCaseStudyBody", () => {
    it("Given_FullCaseStudy_When_Rendered_Then_AllFiveSectionHeadingsAreShown", () => {
        render(<ProjectCaseStudyBody caseStudy={fullProject.caseStudy}/>);

        expect(screen.getAllByRole("heading", {level: 2}).map((heading) => heading.textContent)).toEqual([
            "Problem",
            "Approach",
            "Architecture & Highlights",
            "Results",
            "Screenshots",
        ]);
    });

    it("Given_PartialCaseStudy_When_Rendered_Then_EmptyOptionalSectionsAreOmitted", () => {
        render(
            <ProjectCaseStudyBody
                caseStudy={{
                    problem: "Only the problem is set.",
                    approach: "   ",
                    highlights: [],
                    results: [],
                    screenshots: [],
                }}
            />,
        );

        expect(screen.getAllByRole("heading", {level: 2}).map((heading) => heading.textContent)).toEqual(["Problem"]);
    });

    it("Given_UndefinedCaseStudy_When_Rendered_Then_NothingIsRendered", () => {
        const {container} = render(<ProjectCaseStudyBody caseStudy={undefined}/>);

        expect(container.firstChild).toBeNull();
    });

    it("Given_EmptyCaseStudyObject_When_Rendered_Then_NothingIsRendered", () => {
        const {container} = render(<ProjectCaseStudyBody caseStudy={{problem: "", highlights: []}}/>);

        expect(container.firstChild).toBeNull();
    });
});

describe("ProjectAdjacentNav", () => {
    it("Given_PreviousAndNextProjects_When_Rendered_Then_PreviousLinkPointsToPreviousSlug", () => {
        render(<ProjectAdjacentNav previous={prevProject} next={nextProject}/>);

        expect(screen.getByRole("link", {name: /Previous Project/})).toHaveAttribute("href", "/Projects/prev-project");
    });

    it("Given_PreviousAndNextProjects_When_Rendered_Then_NextLinkPointsToNextSlug", () => {
        render(<ProjectAdjacentNav previous={prevProject} next={nextProject}/>);

        expect(screen.getByRole("link", {name: /Next Project/})).toHaveAttribute("href", "/Projects/next-project");
    });

    it("Given_NoAdjacentProjects_When_Rendered_Then_NothingIsRendered", () => {
        const {container} = render(<ProjectAdjacentNav previous={null} next={null}/>);

        expect(container.firstChild).toBeNull();
    });
});
