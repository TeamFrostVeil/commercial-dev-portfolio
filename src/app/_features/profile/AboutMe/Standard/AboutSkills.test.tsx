import React from "react";
import {render, screen} from "@testing-library/react";
import AboutSkills from "./AboutSkills";
import type {IAboutMe} from "@/app/_models/user";

const base: IAboutMe = {
    profileImage: "/profile.png",
    elevator: ["Bio."],
    languages: ["TypeScript", "C#"],
    tools: ["Docker", "Azure"],
};

const populated: IAboutMe = {
    ...base,
    frameworks: ["React", "Next.js"],
    cloudDevOps: ["Azure DevOps", "GitHub Actions"],
};

const groupHeadings = () => screen.getAllByRole("heading", {level: 3}).map((h) => h.textContent);

describe("AboutSkills", () => {
    it("Given_DefaultGroups_When_Rendered_Then_SkillsHeadingIsLevelTwo", () => {
        render(<AboutSkills aboutMe={base}/>);

        expect(screen.getByRole("heading", {name: "Skills", level: 2})).toBeInTheDocument();
    });

    it("Given_DefaultGroups_When_Rendered_Then_OnlyLanguagesAndToolsGroupsAreShown", () => {
        render(<AboutSkills aboutMe={base}/>);

        expect(groupHeadings()).toEqual(["Languages", "Tools"]);
    });

    it("Given_AllFourGroups_When_Rendered_Then_GroupsAppearInSpecOrder", () => {
        render(<AboutSkills aboutMe={populated}/>);

        expect(groupHeadings()).toEqual(["Languages", "Frameworks", "Cloud & DevOps", "Tools"]);
    });

    it("Given_AllFourGroups_When_Rendered_Then_GridIsTwoColumnsFromMediumScreens", () => {
        const {container} = render(<AboutSkills aboutMe={populated}/>);

        expect(container.querySelector(".grid")).toHaveClass("grid-cols-1", "md:grid-cols-2", "gap-6");
    });

    it("Given_EmptyFrameworks_When_Rendered_Then_FrameworksGroupIsOmitted", () => {
        render(<AboutSkills aboutMe={{...populated, frameworks: []}}/>);

        expect(screen.queryByRole("heading", {name: "Frameworks"})).not.toBeInTheDocument();
    });

    it("Given_EmptyCloudDevOps_When_Rendered_Then_CloudDevOpsGroupIsOmitted", () => {
        render(<AboutSkills aboutMe={{...populated, cloudDevOps: []}}/>);

        expect(screen.queryByRole("heading", {name: "Cloud & DevOps"})).not.toBeInTheDocument();
    });

    it("Given_EmptyLanguages_When_Rendered_Then_LanguagesGroupIsOmitted", () => {
        render(<AboutSkills aboutMe={{...base, languages: []}}/>);

        expect(screen.queryByRole("heading", {name: "Languages"})).not.toBeInTheDocument();
    });

    it("Given_EmptyTools_When_Rendered_Then_ToolsGroupIsOmitted", () => {
        render(<AboutSkills aboutMe={{...base, tools: []}}/>);

        expect(screen.queryByRole("heading", {name: "Tools"})).not.toBeInTheDocument();
    });

    it("Given_EveryGroupEmpty_When_Rendered_Then_NothingIsRendered", () => {
        const {container} = render(
            <AboutSkills aboutMe={{...base, languages: [], tools: [], frameworks: [], cloudDevOps: []}}/>,
        );

        expect(container).toBeEmptyDOMElement();
    });

    it("Given_Groups_When_Rendered_Then_EachSkillListIsLabelledByItsGroupHeading", () => {
        render(<AboutSkills aboutMe={populated}/>);

        expect(screen.getByRole("list", {name: "Cloud & DevOps"})).toBeInTheDocument();
    });
});
