import React from "react";
import {render, screen} from "@testing-library/react";
import ActionButtonContainer from "./ActionButtonContainer";
import {siteConfig} from "@/site.config";

describe("ActionButtonContainer", () => {
    const originalProjects = siteConfig.sections.projects;

    afterEach(() => {
        siteConfig.sections.projects = originalProjects;
    });

    it("Given_ProjectsEnabled_When_Rendered_Then_TheViewProjectsLinkPointsToTheProjectsPage", () => {
        siteConfig.sections.projects = true;
        render(<ActionButtonContainer/>);

        expect(screen.getByRole("link", {name: siteConfig.copy.viewProjects})).toHaveAttribute("href", "/Projects");
    });

    it("Given_ProjectsEnabled_When_Rendered_Then_TheDownloadResumeLinkPointsToTheResume", () => {
        siteConfig.sections.projects = true;
        render(<ActionButtonContainer/>);

        expect(screen.getByRole("link", {name: siteConfig.copy.downloadResume})).toHaveAttribute(
            "href",
            siteConfig.resume.path,
        );
    });

    it("Given_TheDownloadResumeLink_When_Rendered_Then_ItDownloadsTheConfiguredFileName", () => {
        render(<ActionButtonContainer/>);

        expect(screen.getByRole("link", {name: siteConfig.copy.downloadResume})).toHaveAttribute(
            "download",
            siteConfig.resume.downloadName,
        );
    });

    it("Given_ProjectsEnabled_When_Rendered_Then_ViewProjectsComesBeforeDownloadResume", () => {
        siteConfig.sections.projects = true;
        render(<ActionButtonContainer/>);

        expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual([
            siteConfig.copy.viewProjects,
            siteConfig.copy.downloadResume,
        ]);
    });

    it("Given_ProjectsDisabled_When_Rendered_Then_HidesViewProjectsLink", () => {
        siteConfig.sections.projects = false;
        render(<ActionButtonContainer/>);

        expect(screen.queryByRole("link", {name: siteConfig.copy.viewProjects})).not.toBeInTheDocument();
    });

    it("Given_ProjectsDisabled_When_Rendered_Then_DownloadResumeIsStillOffered", () => {
        siteConfig.sections.projects = false;
        render(<ActionButtonContainer/>);

        expect(screen.getByRole("link", {name: siteConfig.copy.downloadResume})).toBeInTheDocument();
    });

    it("Given_ProjectsEnabled_When_Rendered_Then_ViewProjectsIsMarkedPrimary", () => {
        siteConfig.sections.projects = true;
        render(<ActionButtonContainer/>);

        expect(screen.getByRole("link", {name: siteConfig.copy.viewProjects})).toHaveAttribute("data-variant", "primary");
    });

    it("Given_ProjectsEnabled_When_Rendered_Then_DownloadResumeIsMarkedSecondary", () => {
        siteConfig.sections.projects = true;
        render(<ActionButtonContainer/>);

        expect(screen.getByRole("link", {name: siteConfig.copy.downloadResume})).toHaveAttribute("data-variant", "secondary");
    });

    it("Given_ProjectsDisabled_When_Rendered_Then_DownloadResumeIsMarkedPrimary", () => {
        siteConfig.sections.projects = false;
        render(<ActionButtonContainer/>);

        expect(screen.getByRole("link", {name: siteConfig.copy.downloadResume})).toHaveAttribute("data-variant", "primary");
    });
});
