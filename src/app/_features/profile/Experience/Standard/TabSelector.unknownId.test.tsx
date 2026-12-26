import React from "react";
import {fireEvent, render, screen, within} from "@testing-library/react";
import TabSelector from "./TabSelector";
import type {IJobInfo} from "@/app/_models/user";

jest.mock("./TabSelectorButtons", () => ({
    __esModule: true,
    default: ({openExperience}: {openExperience: (id: string) => void}) => (
        <button type="button" onClick={() => openExperience("missing-id")}>
            Unknown company
        </button>
    ),
}));

const jobs: IJobInfo[] = [
    {
        id: "1",
        CompanyName: "TechCorp",
        Position: "Software Engineer",
        CompanyURL: "https://techcorp.com",
        Tenure: "Jan 2020 - Present",
        BulletPoints: ["Developed key features"],
    },
];

describe("TabSelector with an unknown company id", () => {
    it("Given_TheFirstCompany_When_AnUnknownIdIsOpened_Then_TheFirstCompanyDetailsStayShown", () => {
        render(<TabSelector jobExperience={jobs}/>);
        fireEvent.click(screen.getByRole("button", {name: "Unknown company"}));

        expect(within(screen.getByRole("tabpanel")).getByText("Software Engineer")).toBeInTheDocument();
    });

    it("Given_TheFirstCompany_When_AnUnknownIdIsOpened_Then_NoUnknownFallbackIsShown", () => {
        render(<TabSelector jobExperience={jobs}/>);
        fireEvent.click(screen.getByRole("button", {name: "Unknown company"}));

        expect(screen.queryByText("Unknown")).not.toBeInTheDocument();
    });
});
