import React from "react";
import {render, screen} from "@testing-library/react";
import ThreeQuarterView from "./ThreeQuarterView";

describe("ThreeQuarterView", () => {
    it("Given_Children_When_Rendered_Then_DisplaysChildren", () => {
        render(<ThreeQuarterView><p>Test Child</p></ThreeQuarterView>);

        expect(screen.getByText("Test Child")).toBeInTheDocument();
    });

    it("Given_DividerTrue_When_Rendered_Then_AppliesTopBorder", () => {
        render(<ThreeQuarterView divider={true}><p>Divided Child</p></ThreeQuarterView>);

        expect(screen.getByText("Divided Child").parentElement).toHaveClass("border-t", "border-border");
    });

    it("Given_DividerFalse_When_Rendered_Then_OmitsTopBorder", () => {
        render(<ThreeQuarterView divider={false}><p>Plain Child</p></ThreeQuarterView>);

        expect(screen.getByText("Plain Child").parentElement).not.toHaveClass("border-t");
    });
});
