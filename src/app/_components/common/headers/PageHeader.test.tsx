import React from "react";
import {render, screen} from "@testing-library/react";
import PageHeader from "./PageHeader";

describe("PageHeader", () => {
    it("Given_ATitle_When_Rendered_Then_TheTitleIsThePageHeading", () => {
        render(<PageHeader title="Page Title"/>);

        expect(screen.getByRole("heading", {level: 1, name: "Page Title"})).toBeInTheDocument();
    });
});
