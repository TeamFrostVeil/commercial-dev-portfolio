import React from "react";
import {render, screen} from "@testing-library/react";
import ActionButtonContainer from "./ActionButtonContainer";
import {siteConfig} from "@/site.config";

jest.mock("@/site.config", () => {
    const {siteConfig: actual} = jest.requireActual("@/site.config");
    return {
        siteConfig: {
            ...actual,
            sections: {...actual.sections},
            resume: {...actual.resume},
            copy: {...actual.copy, availability: {...actual.copy.availability}},
            contactForm: {...actual.contactForm},
            navigation: actual.navigation.map((item: object) => ({...item})),
        },
    };
});

describe("ActionButtonContainer", () => {
    beforeEach(() => {
        const defaults = jest.requireActual("@/site.config").siteConfig;
        Object.assign(siteConfig.sections, defaults.sections);
        Object.assign(siteConfig.resume, defaults.resume);
        Object.assign(siteConfig.copy, defaults.copy);
        siteConfig.navigation.forEach((item, index) => Object.assign(item, defaults.navigation[index]));
    });

    it("Given_DefaultConfig_When_Rendered_Then_ResumeLinkUsesConfigPath", () => {
        render(<ActionButtonContainer/>);

        expect(screen.getByText("Download Resume")).toHaveAttribute("href", "/Resume.pdf");
    });

    it("Given_DefaultConfig_When_Rendered_Then_ResumeLinkUsesConfigDownloadName", () => {
        render(<ActionButtonContainer/>);

        expect(screen.getByText("Download Resume")).toHaveAttribute("download", "Resume.pdf");
    });

    it("Given_CustomResumePath_When_Rendered_Then_ResumeLinkUsesIt", () => {
        siteConfig.resume.path = "/files/cv.pdf";

        render(<ActionButtonContainer/>);

        expect(screen.getByText("Download Resume")).toHaveAttribute("href", "/files/cv.pdf");
    });

    it("Given_CustomDownloadName_When_Rendered_Then_ResumeLinkUsesIt", () => {
        siteConfig.resume.downloadName = "cv.pdf";

        render(<ActionButtonContainer/>);

        expect(screen.getByText("Download Resume")).toHaveAttribute("download", "cv.pdf");
    });

    it("Given_CustomViewProjectsLabel_When_Rendered_Then_ButtonShowsIt", () => {
        siteConfig.copy.viewProjects = "See my work";

        render(<ActionButtonContainer/>);

        expect(screen.getByText("See my work")).toHaveAttribute("href", "/Projects");
    });

    it("Given_ACustomProjectsPath_When_Rendered_Then_ViewProjectsButtonLinksToIt", () => {
        siteConfig.navigation.find((item) => item.section === "projects")!.path = "/Work";

        render(<ActionButtonContainer/>);

        expect(screen.getByText("View Projects ->")).toHaveAttribute("href", "/Work");
    });

    it("Given_ProjectsOn_When_Rendered_Then_ViewProjectsButtonIsShown", () => {
        render(<ActionButtonContainer/>);

        expect(screen.getByText("View Projects ->")).toBeInTheDocument();
    });

    it("Given_ProjectsOff_When_Rendered_Then_ViewProjectsButtonIsHidden", () => {
        siteConfig.sections.projects = false;

        render(<ActionButtonContainer/>);

        expect(screen.queryByText("View Projects ->")).not.toBeInTheDocument();
    });

    it("Given_ProjectsOff_When_Rendered_Then_ResumeButtonStays", () => {
        siteConfig.sections.projects = false;

        render(<ActionButtonContainer/>);

        expect(screen.getByText("Download Resume")).toBeInTheDocument();
    });
});
