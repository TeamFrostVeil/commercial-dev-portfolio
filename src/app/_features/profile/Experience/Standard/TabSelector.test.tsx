import React from "react";
import {fireEvent, render, screen, within} from "@testing-library/react";
import TabSelector from "./TabSelector";
import type {IJobInfo} from "@/app/_models/user";

const jobs: IJobInfo[] = [
    {
        id: "1",
        CompanyName: "TechCorp",
        Position: "Software Engineer",
        CompanyURL: "https://techcorp.com",
        Tenure: "Jan 2020 - Present",
        BulletPoints: ["Developed key features"],
    },
    {
        id: "2",
        CompanyName: "WebWorks",
        Position: "Front-End Developer",
        CompanyURL: "https://webworks.com",
        Tenure: "Jan 2018 - Dec 2019",
        BulletPoints: ["Built responsive websites"],
    },
];

describe("TabSelector", () => {
    it("Given_Jobs_When_Rendered_Then_OneTabIsShownPerCompany", () => {
        render(<TabSelector jobExperience={jobs}/>);

        expect(screen.getAllByRole("tab").map((tab) => tab.textContent)).toEqual(["TechCorp", "WebWorks"]);
    });

    it("Given_Jobs_When_Rendered_Then_TheFirstCompanyTabIsSelected", () => {
        render(<TabSelector jobExperience={jobs}/>);

        expect(screen.getByRole("tab", {name: "TechCorp"})).toHaveAttribute("aria-selected", "true");
    });

    it("Given_Jobs_When_Rendered_Then_TheFirstCompanyDetailsAreShown", () => {
        render(<TabSelector jobExperience={jobs}/>);

        expect(within(screen.getByRole("tabpanel")).getByText("Software Engineer")).toBeInTheDocument();
    });

    it("Given_TheFirstCompany_When_TheSecondTabIsClicked_Then_TheSecondCompanyDetailsAreShown", () => {
        render(<TabSelector jobExperience={jobs}/>);
        fireEvent.click(screen.getByRole("tab", {name: "WebWorks"}));

        expect(within(screen.getByRole("tabpanel")).getByText("Front-End Developer")).toBeInTheDocument();
    });

    it("Given_TheFirstCompany_When_TheSecondTabIsClicked_Then_TheSecondTabIsSelected", () => {
        render(<TabSelector jobExperience={jobs}/>);
        fireEvent.click(screen.getByRole("tab", {name: "WebWorks"}));

        expect(screen.getByRole("tab", {name: "WebWorks"})).toHaveAttribute("aria-selected", "true");
    });

    it("Given_TheFirstCompany_When_TheSecondTabIsClicked_Then_TheFirstCompanyDetailsAreHidden", () => {
        render(<TabSelector jobExperience={jobs}/>);
        fireEvent.click(screen.getByRole("tab", {name: "WebWorks"}));

        expect(screen.queryByText("Software Engineer")).not.toBeInTheDocument();
    });

    it("Given_TheSecondCompany_When_TheFirstTabIsClicked_Then_TheFirstCompanyDetailsAreShown", () => {
        render(<TabSelector jobExperience={jobs}/>);
        fireEvent.click(screen.getByRole("tab", {name: "WebWorks"}));
        fireEvent.click(screen.getByRole("tab", {name: "TechCorp"}));

        expect(within(screen.getByRole("tabpanel")).getByText("Software Engineer")).toBeInTheDocument();
    });
});
