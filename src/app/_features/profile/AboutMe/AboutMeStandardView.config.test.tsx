import React from "react";
import {render, screen} from "@testing-library/react";
import AboutMeStandardView from "./AboutMeStandardView";
import {siteConfig} from "@/site.config";
import type {IAboutMe} from "@/app/_models/user";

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

jest.mock("./Standard/SummaryBio", () => ({__esModule: true, default: () => <div>bio</div>}));
jest.mock("./Standard/Skills", () => ({
    __esModule: true,
    default: ({title}: { title: string }) => <div data-testid="skills-title">{title}</div>,
}));
jest.mock("next/image", () => ({
    __esModule: true,
    // eslint-disable-next-line @next/next/no-img-element
    default: ({alt}: { alt: string }) => <img alt={alt}/>,
}));

const aboutMe = {elevator: [], languages: [], tools: [], profileImage: {}} as unknown as IAboutMe;

describe("AboutMeStandardView config", () => {
    beforeEach(() => {
        const defaults = jest.requireActual("@/site.config").siteConfig;
        Object.assign(siteConfig.sections, defaults.sections);
        Object.assign(siteConfig.resume, defaults.resume);
        Object.assign(siteConfig.copy, defaults.copy);
        siteConfig.navigation.forEach((item, index) => Object.assign(item, defaults.navigation[index]));
    });

    it("Given_DefaultConfig_When_Rendered_Then_ResumeLinkUsesConfigPath", () => {
        render(<AboutMeStandardView aboutMe={aboutMe}/>);

        expect(screen.getByText("Download Resume")).toHaveAttribute("href", "/Resume.pdf");
    });

    it("Given_DefaultConfig_When_Rendered_Then_ResumeLinkUsesConfigDownloadName", () => {
        render(<AboutMeStandardView aboutMe={aboutMe}/>);

        expect(screen.getByText("Download Resume")).toHaveAttribute("download", "Resume.pdf");
    });

    it("Given_CustomResumePath_When_Rendered_Then_ResumeLinkUsesIt", () => {
        siteConfig.resume.path = "/files/cv.pdf";

        render(<AboutMeStandardView aboutMe={aboutMe}/>);

        expect(screen.getByText("Download Resume")).toHaveAttribute("href", "/files/cv.pdf");
    });

    it("Given_DefaultConfig_When_Rendered_Then_SkillTitlesComeFromConfig", () => {
        render(<AboutMeStandardView aboutMe={aboutMe}/>);

        expect(screen.getAllByTestId("skills-title").map((node) => node.textContent)).toEqual(["Languages", "Tools"]);
    });

    it("Given_CustomSkillTitles_When_Rendered_Then_TheyAreShown", () => {
        siteConfig.copy.languages = "Stack";
        siteConfig.copy.tools = "Gear";

        render(<AboutMeStandardView aboutMe={aboutMe}/>);

        expect(screen.getAllByTestId("skills-title").map((node) => node.textContent)).toEqual(["Stack", "Gear"]);
    });

    it("Given_ContactOn_When_Rendered_Then_ContactButtonLinksToContact", () => {
        render(<AboutMeStandardView aboutMe={aboutMe}/>);

        expect(screen.getByText("Contact")).toHaveAttribute("href", "/Contact");
    });

    it("Given_ACustomContactPath_When_Rendered_Then_ContactButtonLinksToIt", () => {
        siteConfig.navigation.find((item) => item.section === "contact")!.path = "/Reach-Me";

        render(<AboutMeStandardView aboutMe={aboutMe}/>);

        expect(screen.getByText("Contact")).toHaveAttribute("href", "/Reach-Me");
    });

    it("Given_ContactOff_When_Rendered_Then_ContactButtonIsHidden", () => {
        siteConfig.sections.contact = false;

        render(<AboutMeStandardView aboutMe={aboutMe}/>);

        expect(screen.queryByText("Contact")).not.toBeInTheDocument();
    });
});
