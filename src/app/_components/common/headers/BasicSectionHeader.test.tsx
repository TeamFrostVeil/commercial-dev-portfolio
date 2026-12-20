import React from "react";
import {render, screen} from "@testing-library/react";
import BasicSectionHeader from "./BasicSectionHeader";

describe("BasicSectionHeader", () => {
    it("Given_ATitle_When_Rendered_Then_TheTitleIsThePageHeading", () => {
        render(<BasicSectionHeader headerTitle="Help"/>);

        expect(screen.getByRole("heading", {level: 1, name: "Help"})).toBeInTheDocument();
    });

    it("Given_ASubHeaderTitle_When_Rendered_Then_TheSubHeaderIsShown", () => {
        render(<BasicSectionHeader headerTitle="Help" subHeaderTitle="Common questions"/>);

        expect(screen.getByText("Common questions")).toBeInTheDocument();
    });

    it("Given_NoSubHeaderTitle_When_Rendered_Then_OnlyTheTitleIsShown", () => {
        const {container} = render(<BasicSectionHeader headerTitle="Help"/>);

        expect(container).toHaveTextContent(/^Help$/);
    });
});
