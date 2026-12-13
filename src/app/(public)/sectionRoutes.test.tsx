import React from "react";
import {render, screen} from "@testing-library/react";
import {siteConfig} from "@/site.config";
import type {SectionId} from "@/app/_models/siteConfig";
import AboutMePage from "./AboutMe/page";
import ArticlesPage from "./Articles/page";
import ContactPage from "./Contact/page";
import ExperiencePage from "./Experience/page";
import ProjectsPage from "./Projects/page";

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

jest.mock("next/navigation", () => ({
    notFound: () => {
        throw new Error("NEXT_NOT_FOUND");
    },
}));

jest.mock("../../../data/user", () => ({
    user: {contactInfo: {}, jobs: [], projects: [], subprojects: []},
}));

jest.mock("@/app/_features/profile/AboutMe", () => ({__esModule: true, default: () => <p>about content</p>}));
jest.mock("@/app/_features/profile/Experience", () => ({__esModule: true, default: () => <p>experience content</p>}));
jest.mock("@/app/_features/profile/ProjectWorks", () => ({__esModule: true, default: () => <p>projects content</p>}));
jest.mock("@/app/_features/profile/ContactMe", () => ({__esModule: true, default: () => <p>contact content</p>}));
jest.mock("@/app/_features/articles/ArticlesHome", () => ({__esModule: true, default: () => <p>articles content</p>}));

const routes: [SectionId, React.FC, string][] = [
    ["about", AboutMePage, "about content"],
    ["experience", ExperiencePage, "experience content"],
    ["projects", ProjectsPage, "projects content"],
    ["articles", ArticlesPage, "articles content"],
    ["contact", ContactPage, "contact content"],
];

describe("section routes", () => {
    beforeEach(() => {
        Object.keys(siteConfig.sections).forEach((key) => {
            siteConfig.sections[key as SectionId] = true;
        });
        jest.spyOn(console, "error").mockImplementation(() => undefined);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe.each(routes)("%s", (section, Page, content) => {
        it("Given_SectionIsOn_When_RouteIsOpened_Then_ContentIsRendered", () => {
            render(<Page/>);

            expect(screen.getByText(content)).toBeInTheDocument();
        });

        it("Given_SectionIsOff_When_RouteIsOpened_Then_NotFoundIsRaised", () => {
            siteConfig.sections[section] = false;

            expect(() => render(<Page/>)).toThrow("NEXT_NOT_FOUND");
        });
    });
});
