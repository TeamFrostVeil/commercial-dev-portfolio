import React from "react";
import {render, screen} from "@testing-library/react";
import PersonaContainer from "./PersonaContainer";
import type {IProfile} from "@/app/_models/user";

const profile = (overrides: Partial<IProfile> = {}): IProfile =>
    ({
        name: "Chris Reichert",
        headline: "Software Developer",
        quickDescription: "C# / TypeScript",
        ...overrides,
    }) as IProfile;

describe("PersonaContainer", () => {
    it("Given_Profile_When_Rendered_Then_DisplaysNameAsHeading", () => {
        render(<PersonaContainer persona={profile()}/>);

        expect(screen.getByRole("heading", {level: 1, name: "Chris Reichert"})).toBeInTheDocument();
    });

    it("Given_QuickDescription_When_Rendered_Then_AppendsWithEmDash", () => {
        render(<PersonaContainer persona={profile()}/>);

        expect(
            screen.getByText((_, element) =>
                element?.tagName === "P" && element.textContent === "Software Developer — C# / TypeScript",
            ),
        ).toBeInTheDocument();
    });

    it("Given_EmptyQuickDescription_When_Rendered_Then_OmitsEmDash", () => {
        render(<PersonaContainer persona={profile({quickDescription: ""})}/>);

        expect(screen.getByText("Software Developer")).toBeInTheDocument();
    });

    it("Given_UndefinedQuickDescription_When_Rendered_Then_OmitsEmDash", () => {
        render(<PersonaContainer persona={profile({quickDescription: undefined})}/>);

        expect(screen.queryByText(/—/)).not.toBeInTheDocument();
    });
});
