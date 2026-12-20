import React from "react";
import {render, screen} from "@testing-library/react";
import UnderConstruction from "./UnderConstruction";

describe("UnderConstruction", () => {
    it("Given_TheUnderConstructionNotice_When_Rendered_Then_ItIsThePageHeading", () => {
        render(<UnderConstruction/>);

        expect(screen.getByRole("heading", {level: 1, name: "Under Construction. Come Back Soon!!"})).toBeInTheDocument();
    });
});
