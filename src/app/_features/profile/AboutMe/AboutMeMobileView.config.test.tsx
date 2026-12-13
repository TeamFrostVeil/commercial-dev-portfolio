import React from "react";
import {fireEvent, render, screen} from "@testing-library/react";
import AboutMeMobileView from "./AboutMeMobileView";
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

jest.mock("./Mobile/SummaryBioMobile", () => ({
    SummaryBioMobile: ({setMoreButton}: { setMoreButton: (value: boolean) => void }) => (
        <button onClick={() => setMoreButton(false)}>Show more</button>
    ),
}));
jest.mock("./ListBlock", () => ({
    __esModule: true,
    default: ({title}: { title: string }) => <h3 data-testid="list-title">{title}</h3>,
}));
jest.mock("next/image", () => ({
    __esModule: true,
    // eslint-disable-next-line @next/next/no-img-element
    default: ({alt}: { alt: string }) => <img alt={alt}/>,
}));

const aboutMe = {elevator: [], languages: [], tools: [], profileImage: {}} as unknown as IAboutMe;

describe("AboutMeMobileView config", () => {
    beforeEach(() => {
        siteConfig.copy.languages = "Languages";
        siteConfig.copy.tools = "Tools";
    });

    it("Given_DefaultConfig_When_MoreIsOpened_Then_ListTitlesComeFromConfig", () => {
        render(<AboutMeMobileView aboutMe={aboutMe}/>);
        fireEvent.click(screen.getByText("Show more"));

        expect(screen.getAllByTestId("list-title").map((node) => node.textContent)).toEqual(["Languages", "Tools"]);
    });

    it("Given_CustomListTitles_When_MoreIsOpened_Then_TheyAreShown", () => {
        siteConfig.copy.languages = "Stack";
        siteConfig.copy.tools = "Gear";

        render(<AboutMeMobileView aboutMe={aboutMe}/>);
        fireEvent.click(screen.getByText("Show more"));

        expect(screen.getAllByTestId("list-title").map((node) => node.textContent)).toEqual(["Stack", "Gear"]);
    });
});
