import React from "react";
import {render, screen} from "@testing-library/react";
import CallToActionContainer from "./CallToActionContainer";
import CallToActionHeader from "./CallToActionHeader";
import {siteConfig} from "@/site.config";
import type {IContactInfo} from "@/app/_models/user";

jest.mock("@/site.config", () => {
    const {siteConfig: actual} = jest.requireActual("@/site.config");
    return {
        siteConfig: {
            ...actual,
            sections: {...actual.sections},
            resume: {...actual.resume},
            copy: {...actual.copy, availability: {...actual.copy.availability}},
            contactForm: {...actual.contactForm},
            navigation: actual.navigation.map((item: object) => ({...item})),
        },
    };
});

jest.mock("./CallToActionSocials", () => ({__esModule: true, default: () => <div>socials</div>}));

const contactInfo = {email: "", contactBrief: "brief", socials: []} as IContactInfo;

describe("CallToActionContainer config", () => {
    beforeEach(() => {
        const defaults = jest.requireActual("@/site.config").siteConfig;
        Object.assign(siteConfig.sections, defaults.sections);
        Object.assign(siteConfig.resume, defaults.resume);
        Object.assign(siteConfig.copy, defaults.copy);
    });

    it("Given_DefaultConfig_When_Rendered_Then_ResumeLinkUsesConfigPath", () => {
        render(<CallToActionContainer contactInfo={contactInfo}/>);

        expect(screen.getByText("Download Resume")).toHaveAttribute("href", "/Resume.pdf");
    });

    it("Given_DefaultConfig_When_Rendered_Then_ResumeLinkUsesConfigDownloadName", () => {
        render(<CallToActionContainer contactInfo={contactInfo}/>);

        expect(screen.getByText("Download Resume")).toHaveAttribute("download", "Resume.pdf");
    });

    it("Given_CustomResumePath_When_Rendered_Then_ResumeLinkUsesIt", () => {
        siteConfig.resume.path = "/files/cv.pdf";

        render(<CallToActionContainer contactInfo={contactInfo}/>);

        expect(screen.getByText("Download Resume")).toHaveAttribute("href", "/files/cv.pdf");
    });

    it("Given_CustomDownloadLabel_When_Rendered_Then_ButtonShowsIt", () => {
        siteConfig.copy.downloadResume = "Get my CV";

        render(<CallToActionContainer contactInfo={contactInfo}/>);

        expect(screen.getByText("Get my CV")).toBeInTheDocument();
    });
});

describe("CallToActionHeader config", () => {
    beforeEach(() => {
        Object.assign(siteConfig.copy, jest.requireActual("@/site.config").siteConfig.copy);
    });

    it("Given_DefaultConfig_When_Rendered_Then_HeadingShowsLetsTalk", () => {
        render(<CallToActionHeader contactInfo={contactInfo}/>);

        expect(screen.getByRole("heading", {name: "Let's Talk"})).toBeInTheDocument();
    });

    it("Given_CustomHeading_When_Rendered_Then_HeadingShowsIt", () => {
        siteConfig.copy.letsTalk = "Say hello";

        render(<CallToActionHeader contactInfo={contactInfo}/>);

        expect(screen.getByRole("heading", {name: "Say hello"})).toBeInTheDocument();
    });
});

describe("CallToActionContainer contact CTA hierarchy (#391)", () => {
    it("Given_ContactPage_When_Rendered_Then_DownloadResumeIsSecondaryVariant", () => {
        render(<CallToActionContainer contactInfo={contactInfo}/>);

        expect(screen.getByText("Download Resume")).toHaveAttribute("data-variant", "secondary");
    });

    it("Given_ContactPage_When_Rendered_Then_NoPrimaryVariantButtonRemainsInLeftColumn", () => {
        const {container} = render(<CallToActionContainer contactInfo={contactInfo}/>);

        expect(container.querySelectorAll('[data-variant="primary"]')).toHaveLength(0);
    });

    it("Given_ContactPage_When_Rendered_Then_DownloadResumeUsesSecondaryOutlineClasses", () => {
        render(<CallToActionContainer contactInfo={contactInfo}/>);

        expect(screen.getByText("Download Resume")).toHaveClass("bg-transparent");
    });

    it("Given_ContactPage_When_Rendered_Then_LeftColumnDoesNotUseJustifyBetween", () => {
        const {container} = render(<CallToActionContainer contactInfo={contactInfo}/>);

        expect(container.firstElementChild).not.toHaveClass("justify-between");
    });

    it("Given_ContactPage_When_Rendered_Then_LeftColumnKeepsGap6BetweenSocialsAndResume", () => {
        const {container} = render(<CallToActionContainer contactInfo={contactInfo}/>);

        expect(container.firstElementChild).toHaveClass("gap-6");
    });
});
