import React from "react";
import {render, screen} from "@testing-library/react";
import ContactForm from "@/app/_features/profile/ContactMe/Standard/ContactForm";
import FormInputsShowcase from "@/app/_features/styleGuide/FormInputsShowcase";
import NavBarContainer from "@/app/_components/ui/NavBar/NavBarContainer";
import ThreeQuarterView from "@/app/_components/ui/SubViews/ThreeQuarterView";
import CopyrightText from "@/app/_components/ui/Footer/CopyrightText";
import StatusPage from "@/app/_components/common/StatusPage";
import {siteConfig} from "@/site.config";

describe("Contact form inputs (#390)", () => {
    it("Given_TheContactForm_When_Rendered_Then_TheNameInputUsesTheStrongerBorder", () => {
        render(<ContactForm/>);

        expect(screen.getByLabelText(siteConfig.copy.contactFormLabels.name)).toHaveClass("border-border/70");
    });

    it("Given_TheContactForm_When_Rendered_Then_TheNameInputHasNoShadow", () => {
        render(<ContactForm/>);

        expect(screen.getByLabelText(siteConfig.copy.contactFormLabels.name)).not.toHaveClass("shadow-sm");
    });

    it("Given_TheContactForm_When_Rendered_Then_TheMessageFieldFocusBorderUsesFocusVisible", () => {
        render(<ContactForm/>);

        expect(screen.getByLabelText(siteConfig.copy.contactFormLabels.message)).toHaveClass("focus-visible:border-accent");
    });

    it("Given_TheStyleGuideInputs_When_Rendered_Then_TheDefaultInputUsesTheStrongerBorder", () => {
        render(<FormInputsShowcase/>);

        expect(screen.getByLabelText("Name (default)")).toHaveClass("border-border/70");
    });

    it("Given_TheStyleGuideInputs_When_Rendered_Then_TheDefaultInputHasNoShadow", () => {
        render(<FormInputsShowcase/>);

        expect(screen.getByLabelText("Name (default)")).not.toHaveClass("shadow-sm");
    });

    it("Given_TheStyleGuideInputs_When_Rendered_Then_TheErrorInputKeepsTheErrorBorder", () => {
        render(<FormInputsShowcase/>);

        expect(screen.getByLabelText("Email (error)")).toHaveClass("border-red-600");
    });
});

describe("Header brand (#390)", () => {
    it("Given_TheHeader_When_Rendered_Then_TheSiteNameIsNotTruncated", () => {
        render(<NavBarContainer><span>Child</span></NavBarContainer>);

        expect(screen.getByText(siteConfig.site.name)).not.toHaveClass("truncate");
    });

    it("Given_TheHeader_When_Rendered_Then_TheLogoIsSmallerOnNarrowScreens", () => {
        const {container} = render(<NavBarContainer><span>Child</span></NavBarContainer>);

        expect(container.querySelector("img")).toHaveClass("w-9", "h-9", "sm:w-11", "sm:h-11");
    });

    it("Given_TheHeader_When_Rendered_Then_TheLogoIsNotClippedToACircle", () => {
        const {container} = render(<NavBarContainer><span>Child</span></NavBarContainer>);

        expect(container.querySelector("img")).not.toHaveClass("rounded-full");
    });

    it("Given_TheSiteConfig_When_Read_Then_TheSiteNameIsUnchanged", () => {
        expect(siteConfig.site.name).toBe("Portfolio Landing Page");
    });
});

describe("Status page logo (#390)", () => {
    it("Given_TheStatusPage_When_Rendered_Then_TheLogoIsNotClippedToACircle", () => {
        const {container} = render(<StatusPage><p>Status</p></StatusPage>);

        expect(container.querySelector("img")).not.toHaveClass("rounded-full");
    });
});

describe("Footer row (#390)", () => {
    it("Given_TheFooterDivider_When_Rendered_Then_TheRowDoesNotWrap", () => {
        const {container} = render(<ThreeQuarterView divider={true}><p>Child</p></ThreeQuarterView>);

        expect(container.querySelector(".flex-nowrap")).toHaveClass("border-border/30");
    });

    it("Given_AViewWithoutADivider_When_Rendered_Then_TheRowStillWraps", () => {
        const {container} = render(<ThreeQuarterView><p>Child</p></ThreeQuarterView>);

        expect(container.querySelector(".flex-wrap")).toBeInTheDocument();
    });

    it("Given_TheCopyrightText_When_Rendered_Then_ItUsesSmallerTextOnNarrowScreens", () => {
        render(<CopyrightText text="Chris Reichert"/>);

        expect(screen.getByText(/Chris Reichert/)).toHaveClass("text-xs", "sm:text-sm");
    });
});
