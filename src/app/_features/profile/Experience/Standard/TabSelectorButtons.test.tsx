import React from "react";
import {fireEvent, render, screen} from "@testing-library/react";
import TabSelectorButtons from "./TabSelectorButtons";
import type {IJobInfo} from "@/app/_models/user";

const mockJobExperience: IJobInfo[] = [
    {
        id: "1",
        CompanyName: "Company A",
        Position: "Developer",
        CompanyURL: "https://companya.example",
        Tenure: "2020 - 2022",
        BulletPoints: ["Built features"],
    },
    {
        id: "2",
        CompanyName: "Company B",
        Position: "Senior Developer",
        CompanyURL: "https://companyb.example",
        Tenure: "2022 - Present",
        BulletPoints: ["Led architecture"],
    },
];

describe("TabSelectorButtons", () => {
    it("Given_Jobs_When_Rendered_Then_RendersTabForEachCompany", () => {
        render(
            <TabSelectorButtons
                jobExperience={mockJobExperience}
                openExperience={jest.fn()}
                companyInBodyId="1"
            />
        );

        expect(screen.getAllByRole("tab")).toHaveLength(2);
    });

    it("Given_SelectedCompany_When_Rendered_Then_MarksActiveTabWithAriaSelectedTrue", () => {
        render(
            <TabSelectorButtons
                jobExperience={mockJobExperience}
                openExperience={jest.fn()}
                companyInBodyId="1"
            />
        );

        expect(screen.getByRole("tab", {name: "Company A"})).toHaveAttribute("aria-selected", "true");
    });

    it("Given_InactiveTabClicked_When_Clicked_Then_CallsOpenExperienceWithCompanyId", () => {
        const openExperience = jest.fn();
        render(
            <TabSelectorButtons
                jobExperience={mockJobExperience}
                openExperience={openExperience}
                companyInBodyId="1"
            />
        );

        fireEvent.click(screen.getByRole("tab", {name: "Company B"}));

        expect(openExperience).toHaveBeenCalledWith("2");
    });

    it("Given_EmptyJobs_When_Rendered_Then_RendersNoTabs", () => {
        render(
            <TabSelectorButtons
                jobExperience={[]}
                openExperience={jest.fn()}
                companyInBodyId=""
            />
        );

        expect(screen.queryAllByRole("tab")).toHaveLength(0);
    });
});
