import React from "react";
import {render, screen} from "@testing-library/react";
import HeadlineStandardView from "./HeadlineStandardView";
import {siteConfig} from "@/site.config";
import type {IProfile} from "@/app/_models/user";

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

jest.mock("@/app/_features/profile/Headline/Standard/PersonaContainer", () => ({__esModule: true, default: () => <div>persona</div>}));
jest.mock("@/app/_features/profile/Headline/Standard/AvailabilityStatusContainer", () => ({__esModule: true, default: () => <div>availability</div>}));
jest.mock("@/app/_features/profile/Headline/Standard/ActionButtonContainer", () => ({__esModule: true, default: () => <div>actions</div>}));
jest.mock("@/app/_features/profile/FeaturedProject/FeaturedProjectStandardView", () => ({
    __esModule: true,
    default: () => <div>featured project</div>,
}));

const headLine = {name: "n", headline: "h", quickDescription: "", profileURL: "", workStatus: {contract: true, fullTime: true, notOpen: false}} as IProfile;

describe("HeadlineStandardView sections", () => {
    beforeEach(() => {
        siteConfig.sections.projects = true;
    });

    it("Given_ProjectsOn_When_Rendered_Then_FeaturedProjectIsShown", () => {
        render(<HeadlineStandardView headLine={headLine} featuredProject={[]}/>);

        expect(screen.getByText("featured project")).toBeInTheDocument();
    });

    it("Given_ProjectsOff_When_Rendered_Then_FeaturedProjectIsHidden", () => {
        siteConfig.sections.projects = false;

        render(<HeadlineStandardView headLine={headLine} featuredProject={[]}/>);

        expect(screen.queryByText("featured project")).not.toBeInTheDocument();
    });

    it("Given_ProjectsOff_When_Rendered_Then_RestOfHeadlineStays", () => {
        siteConfig.sections.projects = false;

        render(<HeadlineStandardView headLine={headLine} featuredProject={[]}/>);

        expect(screen.getByText("persona")).toBeInTheDocument();
    });
});
