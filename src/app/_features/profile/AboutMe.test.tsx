import React from "react";
import {render, screen} from "@testing-library/react";
import AboutMe from "./AboutMe";
import {siteConfig} from "@/site.config";
import type {IAboutMe} from "@/app/_models/user";
import {user} from "../../../../data/user";

jest.mock("@/site.config", () => {
    const {siteConfig: actual} = jest.requireActual("@/site.config");
    return {
        siteConfig: {
            ...actual,
            copy: {...actual.copy},
        },
    };
});

const mockAboutMe: IAboutMe = {
    profileImage: {src: "/profile.png", width: 320, height: 320},
    elevator: ["First bio paragraph.", "Second bio paragraph."],
    languages: ["TypeScript", "C#"],
    tools: ["Docker", "Azure"],
};

const populatedAboutMe: IAboutMe = {
    ...mockAboutMe,
    leadLine: "Fixture lead line.",
    positioning: "Fixture positioning line",
    highlights: [
        {value: "10+", label: "Years of experience"},
        {value: "25", label: "Projects delivered"},
        {value: "PMP", label: "Certified"},
        {value: "4", label: "Industries served"},
    ],
    focusAreas: [
        {title: "Business automation", description: "Replacing manual steps."},
        {title: "Full-stack delivery", description: "Database to UI."},
        {title: "Quality & process", description: "Tests and reviews."},
    ],
    frameworks: ["React", "Next.js"],
    cloudDevOps: ["Azure DevOps"],
};

const FOLLOWING = Node.DOCUMENT_POSITION_FOLLOWING;
const isBefore = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & FOLLOWING);

describe("AboutMe", () => {
    beforeEach(() => {
        Object.assign(siteConfig.copy, jest.requireActual("@/site.config").siteConfig.copy);
    });

    it("Given_AboutMeData_When_Rendered_Then_RendersSingleBioInstance", () => {
        render(<AboutMe aboutMe={mockAboutMe}/>);

        expect(screen.getAllByText("First bio paragraph.")).toHaveLength(1);
    });

    it("Given_AboutMeData_When_Rendered_Then_RendersSkillsList", () => {
        render(<AboutMe aboutMe={mockAboutMe}/>);

        expect(screen.getByText("TypeScript")).toBeInTheDocument();
    });

    it("Given_DefaultCopy_When_Rendered_Then_SubtitleIsConfigurableAboutSubtitle", () => {
        render(<AboutMe aboutMe={mockAboutMe}/>);

        expect(screen.getByText("Full-stack engineer focused on reliable web apps")).toBeInTheDocument();
    });

    it("Given_DefaultCopy_When_Rendered_Then_OldSubtitleIsGone", () => {
        render(<AboutMe aboutMe={mockAboutMe}/>);

        expect(screen.queryByText("What brought us here")).not.toBeInTheDocument();
    });

    it("Given_Positioning_When_Rendered_Then_PositioningReplacesAboutSubtitle", () => {
        render(<AboutMe aboutMe={{...mockAboutMe, positioning: "Fixture positioning line"}}/>);

        expect(screen.getByText("Fixture positioning line")).toBeInTheDocument();
    });

    it("Given_BlankPositioning_When_Rendered_Then_SubtitleIsOmitted", () => {
        render(<AboutMe aboutMe={{...mockAboutMe, positioning: ""}}/>);

        expect(screen.queryByText("Full-stack engineer focused on reliable web apps")).not.toBeInTheDocument();
    });

    it("Given_BlankAboutSubtitleAndNoPositioning_When_Rendered_Then_SubtitleIsOmitted", () => {
        siteConfig.copy.aboutSubtitle = " ";

        const {container} = render(<AboutMe aboutMe={mockAboutMe}/>);

        expect(container.querySelector("h1")?.nextElementSibling).toBeNull();
    });

    it("Given_AboutMeData_When_Rendered_Then_PortraitHasDescriptiveAlt", () => {
        render(<AboutMe aboutMe={mockAboutMe}/>);

        expect(screen.getByRole("img")).toHaveAttribute("alt", `Portrait of ${user.profile.name}`);
    });

    it("Given_AboutMeData_When_Rendered_Then_PortraitUsesFourByFiveCoverCrop", () => {
        render(<AboutMe aboutMe={mockAboutMe}/>);

        expect(screen.getByRole("img")).toHaveClass("object-cover", "object-top");
    });

    it("Given_AboutMeData_When_Rendered_Then_PortraitFrameIsFourByFiveAndClipsCorners", () => {
        render(<AboutMe aboutMe={mockAboutMe}/>);

        expect(screen.getByRole("img").parentElement).toHaveClass("aspect-[4/5]", "rounded-lg", "overflow-hidden");
    });

    it("Given_AboutMeData_When_Rendered_Then_PortraitColumnSpansFourOfTwelve", () => {
        render(<AboutMe aboutMe={mockAboutMe}/>);

        expect(screen.getByRole("img").closest(".md\\:col-span-4")).not.toBeNull();
    });

    it("Given_AboutMeData_When_Rendered_Then_PortraitComesBeforeBioInDomOrder", () => {
        render(<AboutMe aboutMe={mockAboutMe}/>);

        expect(isBefore(screen.getByRole("img"), screen.getByText("First bio paragraph."))).toBe(true);
    });

    it("Given_AboutMeData_When_Rendered_Then_BioComesBeforeSkillsInDomOrder", () => {
        render(<AboutMe aboutMe={mockAboutMe}/>);

        expect(isBefore(screen.getByText("Second bio paragraph."), screen.getByRole("heading", {name: "Skills"}))).toBe(true);
    });

    it("Given_AboutMeData_When_Rendered_Then_SkillsComeBeforeActionsInDomOrder", () => {
        render(<AboutMe aboutMe={mockAboutMe}/>);

        expect(isBefore(screen.getByRole("heading", {name: "Skills"}), screen.getByText("Download Resume"))).toBe(true);
    });

    it("Given_DefaultData_When_Rendered_Then_NoHighlightsCardsAreShown", () => {
        render(<AboutMe aboutMe={mockAboutMe}/>);

        expect(screen.queryByText("Years of experience")).not.toBeInTheDocument();
    });

    it("Given_DefaultData_When_Rendered_Then_FocusHeadingIsOmitted", () => {
        render(<AboutMe aboutMe={mockAboutMe}/>);

        expect(screen.queryByRole("heading", {name: "What I focus on"})).not.toBeInTheDocument();
    });

    it("Given_EmptyHighlightsAndFocus_When_Rendered_Then_OnlyBioSkillsAndActionsBandsExist", () => {
        const {container} = render(<AboutMe aboutMe={{...mockAboutMe, highlights: [], focusAreas: []}}/>);

        expect(container.querySelector("#AboutMeSection > div.gap-10")?.children).toHaveLength(3);
    });

    it("Given_DefaultData_When_Rendered_Then_NoLeadLineIsShown", () => {
        const {container} = render(<AboutMe aboutMe={mockAboutMe}/>);

        expect(container.querySelectorAll(".md\\:col-span-8 p")).toHaveLength(mockAboutMe.elevator.length);
    });

    it("Given_DefaultData_When_Rendered_Then_HeadingLevelsNeverSkip", () => {
        render(<AboutMe aboutMe={mockAboutMe}/>);

        expect(screen.getAllByRole("heading").map((h) => Number(h.tagName[1]))).toEqual([1, 2, 3, 3]);
    });

    it("Given_PopulatedFixture_When_Rendered_Then_AllFiveBandsExist", () => {
        const {container} = render(<AboutMe aboutMe={populatedAboutMe}/>);

        expect(container.querySelector("#AboutMeSection > div.gap-10")?.children).toHaveLength(5);
    });

    it("Given_PopulatedFixture_When_Rendered_Then_FourHighlightCardsAreShown", () => {
        render(<AboutMe aboutMe={populatedAboutMe}/>);

        expect(screen.getByText("Projects delivered").closest("ul")?.children).toHaveLength(4);
    });

    it("Given_PopulatedFixture_When_Rendered_Then_ThreeFocusCardsAreShown", () => {
        render(<AboutMe aboutMe={populatedAboutMe}/>);

        expect(screen.getByRole("heading", {name: "What I focus on"}).nextElementSibling?.children).toHaveLength(3);
    });

    it("Given_PopulatedFixture_When_Rendered_Then_LeadLineIsShown", () => {
        render(<AboutMe aboutMe={populatedAboutMe}/>);

        expect(screen.getByText("Fixture lead line.")).toBeInTheDocument();
    });

    it("Given_PopulatedFixture_When_Rendered_Then_BandsFollowPortraitHighlightsFocusSkillsActionsOrder", () => {
        const {container} = render(<AboutMe aboutMe={populatedAboutMe}/>);
        const bands = Array.from(container.querySelector("#AboutMeSection > div.gap-10")?.children ?? []);

        expect(bands.map((band) => band.querySelector("img") ? "portrait" : band.textContent?.slice(0, 12))).toEqual([
            "portrait",
            "10+Years of ",
            "What I focus",
            "SkillsLangua",
            "Download Res",
        ]);
    });

    it("Given_PopulatedFixture_When_Rendered_Then_HeadingLevelsNeverSkip", () => {
        render(<AboutMe aboutMe={populatedAboutMe}/>);

        expect(screen.getAllByRole("heading").map((h) => Number(h.tagName[1]))).toEqual([1, 2, 3, 3, 3, 2, 3, 3, 3, 3]);
    });

    it("Given_ShippedUserData_When_Rendered_Then_HighlightsAndFocusAreasAreOmittedByDefault", () => {
        expect([user.aboutMe.highlights, user.aboutMe.focusAreas]).toEqual([undefined, undefined]);
    });
});
