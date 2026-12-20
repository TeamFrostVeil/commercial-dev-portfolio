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

        expect(container.firstElementChild).toBeEmptyDOMElement();
    });
});
