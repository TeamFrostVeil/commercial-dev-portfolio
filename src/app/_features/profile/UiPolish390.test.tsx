import React from "react";
import {render, screen} from "@testing-library/react";
import ContactMe from "./ContactMe";
import Experience from "./Experience";
import ProjectBasic from "./FeaturedProject/ProjectBasic";
import ProjectTile from "./OtherProjects/Standard/ProjectTile";
import ProjectInfoHeader from "./FeaturedProject/Standard/ProjectInfoHeader";
import ProjectInfoToolList from "./FeaturedProject/Standard/ProjectInfoToolList";
import TabSelectorBody from "./Experience/Standard/TabSelectorBody";
import TabSelectorBodySummary from "./Experience/Standard/TabSelectorBodySummary";
import TabSelectorButtons from "./Experience/Standard/TabSelectorButtons";
import AvailabilityStatusContainer from "./Headline/Standard/AvailabilityStatusContainer";
import PersonaContainer from "./Headline/Standard/PersonaContainer";
import {user} from "../../../../data/user";
import type {IJobInfo, IProfile, IProjectInfo} from "@/app/_models/user";

const CARD_CLASSES = ["border-border/25", "shadow-sm", "dark:shadow-none", "dark:ring-1", "dark:ring-white/5"];

const job = (overrides: Partial<IJobInfo> = {}): IJobInfo => ({
    ...user.jobs[0],
    ...overrides,
});

describe("Portfolio card surfaces (#390)", () => {
    it.each(CARD_CLASSES)("Given_TheContactPanel_When_Rendered_Then_ItUsesTheSoftCardClass_%s", (token) => {
        const {container} = render(<ContactMe contactInfo={user.contactInfo}/>);

        expect(container.querySelector("#ContactSection .border")).toHaveClass(token);
    });

    it.each(CARD_CLASSES)("Given_TheExperiencePanel_When_Rendered_Then_ItUsesTheSoftCardClass_%s", (token) => {
        const {container} = render(<Experience jobExperience={user.jobs}/>);

        expect(container.querySelector("#ExperienceSection .border")).toHaveClass(token);
    });

    it.each(CARD_CLASSES)("Given_AFeaturedProject_When_Rendered_Then_TheCardUsesTheSoftCardClass_%s", (token) => {
        const {container} = render(<ProjectBasic project={user.projects[0]}/>);

        expect(container.querySelector("article")).toHaveClass(token);
    });

    it.each(CARD_CLASSES)("Given_AProjectTile_When_Rendered_Then_TheCardUsesTheSoftCardClass_%s", (token) => {
        const project: IProjectInfo = user.subprojects[0] ?? user.projects[0];
        const {container} = render(<ProjectTile project={project}/>);

        expect(container.querySelector("article")).toHaveClass(token);
    });

    it("Given_TheExperiencePanelDivider_When_Rendered_Then_TheLeftDividerUsesTheSoftBorder", () => {
        const {container} = render(<TabSelectorBody displayedCompany={job()}/>);

        expect(container.querySelector("[role='tabpanel']")).toHaveClass("md:border-border/25");
    });

    it("Given_TheExperienceSummary_When_Rendered_Then_TheTopDividerUsesTheSoftBorder", () => {
        const {container} = render(<TabSelectorBodySummary displayedCompany={job()}/>);

        expect(container.firstElementChild).toHaveClass("border-border/25");
    });

    it("Given_AnUnselectedCompanyTab_When_Rendered_Then_ItsHoverBorderUsesTheSoftBorder", () => {
        render(
            <TabSelectorButtons
                jobExperience={user.jobs}
                companyInBodyId={user.jobs[0].id}
                openExperience={() => undefined}
            />,
        );
        const unselected = screen.getAllByRole("tab").find((tab) => tab.getAttribute("aria-selected") === "false");

        expect(unselected).toHaveClass("hover:border-border/25");
    });

    it("Given_AToolList_When_Rendered_Then_EachToolPillUsesTheSoftBorder", () => {
        render(<ProjectInfoToolList toolList={["TypeScript"]}/>);

        expect(screen.getByText("TypeScript")).toHaveClass("border-border/25");
    });
});

describe("ProjectInfoHeader (#390)", () => {
    it("Given_ATitle_When_Rendered_Then_TheFeaturedEyebrowIsShown", () => {
        render(<ProjectInfoHeader title="Sample Project"/>);

        expect(screen.getByText("Featured")).toBeInTheDocument();
    });

    it("Given_ATitle_When_Rendered_Then_TheTitleIsAnH2", () => {
        render(<ProjectInfoHeader title="Sample Project"/>);

        expect(screen.getByRole("heading", {level: 2, name: "Sample Project"})).toBeInTheDocument();
    });

    it("Given_ATitle_When_Rendered_Then_TheSolidAccentBackgroundIsRemoved", () => {
        const {container} = render(<ProjectInfoHeader title="Sample Project"/>);

        expect(container.firstElementChild).not.toHaveClass("bg-accent");
    });
});

describe("AvailabilityStatusContainer pill (#390)", () => {
    const open = {contract: true, fullTime: true, notOpen: false};
    const closed = {contract: false, fullTime: false, notOpen: true};

    it("Given_AnOpenStatus_When_Rendered_Then_ThePillIsFullyRounded", () => {
        const {container} = render(<AvailabilityStatusContainer availability={open}/>);

        expect(container.firstElementChild).toHaveClass("rounded-full");
    });

    it("Given_AnOpenStatus_When_Rendered_Then_TheDotIsSmall", () => {
        const {container} = render(<AvailabilityStatusContainer availability={open}/>);

        expect(container.querySelector("[aria-hidden='true']")).toHaveClass("w-2", "h-2");
    });

    it("Given_AnOpenStatus_When_Rendered_Then_ThePillUsesTheSoftEmeraldTint", () => {
        const {container} = render(<AvailabilityStatusContainer availability={open}/>);

        expect(container.firstElementChild).toHaveClass("bg-emerald-600/10", "border-emerald-600/35");
    });

    it("Given_AClosedStatus_When_Rendered_Then_ThePillUsesTheSoftRoseTint", () => {
        const {container} = render(<AvailabilityStatusContainer availability={closed}/>);

        expect(container.firstElementChild).toHaveClass("bg-rose-900/10", "border-rose-900/35");
    });
});

describe("PersonaContainer subtitle (#390)", () => {
    const persona = {
        name: "Chris Reichert",
        headline: "Software Developer",
        quickDescription: "C# / TypeScript",
    } as IProfile;

    it("Given_AHeadline_When_Rendered_Then_TheHeadlineStacksBelowTheSmallBreakpoint", () => {
        render(<PersonaContainer persona={persona}/>);

        expect(screen.getByText("Software Developer")).toHaveClass("block", "sm:inline");
    });

    it("Given_AQuickDescription_When_Rendered_Then_TheEmDashIsHiddenBelowTheSmallBreakpoint", () => {
        const {container} = render(<PersonaContainer persona={persona}/>);
        const dash = Array.from(container.querySelectorAll("span")).find((span) => span.textContent === " — ");

        expect(dash).toHaveClass("hidden", "sm:inline");
    });
});
