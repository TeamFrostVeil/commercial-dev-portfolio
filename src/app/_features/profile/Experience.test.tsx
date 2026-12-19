import React from "react";
import {fireEvent, render, screen} from "@testing-library/react";
import Experience from "./Experience";
import type {IJobInfo} from "@/app/_models/user";

const mockJobs: IJobInfo[] = [
    {
        id: "j1",
        CompanyName: "Alpha Corp",
        Position: "Engineer",
        CompanyURL: "https://alpha.example",
        Tenure: "2021 - 2023",
        BulletPoints: ["Shipped v1"],
    },
    {
        id: "j2",
        CompanyName: "Beta LLC",
        Position: "Lead Engineer",
        CompanyURL: "https://beta.example",
        Tenure: "2023 - Present",
        BulletPoints: ["Shipped v2"],
    },
];

describe("Experience", () => {
    it("Given_Jobs_When_Rendered_Then_DisplaysFirstJobByDefault", () => {
        render(<Experience jobExperience={mockJobs}/>);

        expect(screen.getByText("Shipped v1")).toBeInTheDocument();
    });

    it("Given_SecondTabClicked_When_Clicked_Then_DisplaysSecondJobDetails", () => {
        render(<Experience jobExperience={mockJobs}/>);

        fireEvent.click(screen.getByRole("tab", {name: "Beta LLC"}));

        expect(screen.getByText("Shipped v2")).toBeInTheDocument();
    });
});
