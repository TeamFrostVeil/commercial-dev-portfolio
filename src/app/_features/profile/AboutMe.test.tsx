import React from "react";
import {render, screen} from "@testing-library/react";
import AboutMe from "./AboutMe";
import type {IAboutMe} from "@/app/_models/user";

const mockAboutMe: IAboutMe = {
    profileImage: {src: "/profile.png", width: 320, height: 320},
    elevator: ["First bio paragraph.", "Second bio paragraph."],
    languages: ["TypeScript", "C#"],
    tools: ["Docker", "Azure"],
};

describe("AboutMe", () => {
    it("Given_AboutMeData_When_Rendered_Then_RendersSingleBioInstance", () => {
        render(<AboutMe aboutMe={mockAboutMe}/>);

        expect(screen.getAllByText("First bio paragraph.")).toHaveLength(1);
    });

    it("Given_AboutMeData_When_Rendered_Then_RendersSkillsList", () => {
        render(<AboutMe aboutMe={mockAboutMe}/>);

        expect(screen.getByText("TypeScript")).toBeInTheDocument();
    });
});
