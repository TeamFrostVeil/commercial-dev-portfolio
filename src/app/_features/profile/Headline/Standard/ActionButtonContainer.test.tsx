import React from "react";
import {render, screen} from "@testing-library/react";
import ActionButtonContainer from "./ActionButtonContainer";
import {siteConfig} from "@/site.config";
import {BUTTON_PRIMARY_CLASS, BUTTON_SECONDARY_CLASS} from "@/app/_components/common/buttons/ButtonGeneric";

describe("ActionButtonContainer", () => {
    const originalProjects = siteConfig.sections.projects;

    afterEach(() => {
        siteConfig.sections.projects = originalProjects;
    });

    it("Given_ProjectsEnabled_When_Rendered_Then_ShowsViewProjectsAsPrimaryButton", () => {
        siteConfig.sections.projects = true;
        render(<ActionButtonContainer/>);

        expect(screen.getByRole("link", {name: siteConfig.copy.viewProjects})).toHaveClass(BUTTON_PRIMARY_CLASS);
    });

    it("Given_ProjectsEnabled_When_Rendered_Then_ShowsDownloadResumeAsSecondaryButton", () => {
        siteConfig.sections.projects = true;
        render(<ActionButtonContainer/>);

        expect(screen.getByRole("link", {name: siteConfig.copy.downloadResume})).toHaveClass(BUTTON_SECONDARY_CLASS);
    });

    it("Given_ProjectsDisabled_When_Rendered_Then_HidesViewProjectsLink", () => {
        siteConfig.sections.projects = false;
        render(<ActionButtonContainer/>);

        expect(screen.queryByRole("link", {name: siteConfig.copy.viewProjects})).not.toBeInTheDocument();
    });

    it("Given_ProjectsDisabled_When_Rendered_Then_PromotesDownloadResumeToPrimaryButton", () => {
        siteConfig.sections.projects = false;
        render(<ActionButtonContainer/>);

        expect(screen.getByRole("link", {name: siteConfig.copy.downloadResume})).toHaveClass(BUTTON_PRIMARY_CLASS);
    });
});
