import React from "react";
import {render, screen} from "@testing-library/react";
import TabSelectorBody from "./TabSelectorBody";
import type {IJobInfo} from "@/app/_models/user";

const company: IJobInfo = {
    id: "1",
    CompanyName: "TechCorp",
    Position: "Software Engineer",
    CompanyURL: "https://techcorp.com",
    Tenure: "Jan 2020 - Present",
    BulletPoints: ["Developed key features", "Led a team of developers", "Improved application performance"],
};

describe("TabSelectorBody", () => {
    it("Given_ACompany_When_Rendered_Then_ThePositionIsShown", () => {
        render(<TabSelectorBody displayedCompany={company}/>);

        expect(screen.getByText(company.Position)).toBeInTheDocument();
    });

    it("Given_ACompany_When_Rendered_Then_TheTenureIsShown", () => {
        render(<TabSelectorBody displayedCompany={company}/>);

        expect(screen.getByText(company.Tenure)).toBeInTheDocument();
    });

    it("Given_ACompany_When_Rendered_Then_EveryBulletPointIsListed", () => {
        render(<TabSelectorBody displayedCompany={company}/>);

        expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(company.BulletPoints);
    });

    it("Given_ACompany_When_Rendered_Then_TheDetailsAreInsideATabPanel", () => {
        render(<TabSelectorBody displayedCompany={company}/>);

        expect(screen.getByRole("tabpanel")).toContainElement(screen.getByText(company.Position));
    });
});
