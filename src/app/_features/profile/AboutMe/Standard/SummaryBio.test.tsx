import React from "react";
import {render, screen} from "@testing-library/react";
import SummaryBio from "./SummaryBio";

const elevator = ["First summary point", "Second summary point", "Third summary point"];

describe("SummaryBio", () => {
    it("Given_ElevatorParagraphs_When_Rendered_Then_EachParagraphIsShown", () => {
        render(<SummaryBio elevator={elevator}/>);

        expect(elevator.map((text) => screen.getByText(text).textContent)).toEqual(elevator);
    });

    it("Given_ElevatorParagraphs_When_Rendered_Then_TheyKeepTheirOrder", () => {
        const {container} = render(<SummaryBio elevator={elevator}/>);

        expect(container).toHaveTextContent(/^First summary pointSecond summary pointThird summary point$/);
    });

    it("Given_AnEmptyElevator_When_Rendered_Then_NoParagraphIsShown", () => {
        const {container} = render(<SummaryBio elevator={[]}/>);

        expect(container.querySelectorAll("p")).toHaveLength(0);
    });

    it("Given_ElevatorParagraphs_When_Rendered_Then_FirstParagraphIsLarger", () => {
        render(<SummaryBio elevator={elevator}/>);

        expect(screen.getByText("First summary point")).toHaveClass("text-lg", "text-primary");
    });

    it("Given_ElevatorParagraphs_When_Rendered_Then_LaterParagraphsAreMuted", () => {
        render(<SummaryBio elevator={elevator}/>);

        expect(screen.getByText("Second summary point")).toHaveClass("text-base", "text-muted");
    });

    it("Given_LeadLine_When_Rendered_Then_LeadLineIsShown", () => {
        render(<SummaryBio elevator={elevator} leadLine="A short lead line."/>);

        expect(screen.getByText("A short lead line.")).toHaveClass("text-xl", "sm:text-2xl", "font-semibold");
    });

    it("Given_LeadLine_When_Rendered_Then_LeadLineComesBeforeTheBio", () => {
        const {container} = render(<SummaryBio elevator={elevator} leadLine="A short lead line."/>);

        expect(container.querySelector("p")).toHaveTextContent("A short lead line.");
    });

    it("Given_NoLeadLine_When_Rendered_Then_OnlyBioParagraphsAreShown", () => {
        const {container} = render(<SummaryBio elevator={elevator}/>);

        expect(container.querySelectorAll("p")).toHaveLength(elevator.length);
    });

    it("Given_BlankLeadLine_When_Rendered_Then_LeadLineIsOmitted", () => {
        const {container} = render(<SummaryBio elevator={elevator} leadLine="   "/>);

        expect(container.querySelectorAll("p")).toHaveLength(elevator.length);
    });
});
