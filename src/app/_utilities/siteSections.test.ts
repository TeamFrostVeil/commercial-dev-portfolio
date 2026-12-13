import {getEnabledNavigation, getSectionPath, isSectionEnabled, requireSection} from "./siteSections";
import {notFound} from "next/navigation";
import {siteConfig} from "@/site.config";
import type {SectionId} from "@/app/_models/siteConfig";

jest.mock("next/navigation", () => ({notFound: jest.fn()}));

jest.mock("@/site.config", () => ({
    siteConfig: {
        sections: {about: true, experience: true, projects: true, articles: true, contact: true},
        navigation: [
            {label: "About", path: "/AboutMe", section: "about"},
            {label: "Projects", path: "/Projects", section: "projects"},
            {label: "Contact", path: "/Contact", section: "contact"},
        ],
    },
}));

const setSections = (projects: boolean, contact: boolean) => {
    siteConfig.sections.projects = projects;
    siteConfig.sections.contact = contact;
};

describe("siteSections", () => {
    beforeEach(() => {
        setSections(true, true);
        jest.mocked(notFound).mockClear();
    });

    describe("isSectionEnabled", () => {
        it("Given_SectionIsOn_When_Checked_Then_ReturnsTrue", () => {
            expect(isSectionEnabled("projects")).toBe(true);
        });

        it("Given_SectionIsOff_When_Checked_Then_ReturnsFalse", () => {
            setSections(false, true);

            expect(isSectionEnabled("projects")).toBe(false);
        });
    });

    describe("getEnabledNavigation", () => {
        it("Given_AllSectionsOn_When_Built_Then_ReturnsEveryItemInOrder", () => {
            const labels = getEnabledNavigation().map((item) => item.label);

            expect(labels).toEqual(["About", "Projects", "Contact"]);
        });

        it("Given_ProjectsOff_When_Built_Then_ProjectsIsLeftOut", () => {
            setSections(false, true);

            const labels = getEnabledNavigation().map((item) => item.label);

            expect(labels).toEqual(["About", "Contact"]);
        });

        it("Given_ContactOff_When_Built_Then_ContactIsLeftOut", () => {
            setSections(true, false);

            const labels = getEnabledNavigation().map((item) => item.label);

            expect(labels).toEqual(["About", "Projects"]);
        });

        it("Given_ANavItem_When_Built_Then_ItKeepsOnlyLabelAndPath", () => {
            expect(getEnabledNavigation()[0]).toEqual({label: "About", path: "/AboutMe"});
        });
    });

    describe("getSectionPath", () => {
        it("Given_ASectionInTheNavigation_When_Asked_Then_ReturnsItsPath", () => {
            expect(getSectionPath("contact")).toBe("/Contact");
        });

        it("Given_ASectionWithoutANavItem_When_Asked_Then_ReturnsUndefined", () => {
            expect(getSectionPath("articles" satisfies SectionId)).toBeUndefined();
        });

        it("Given_AChangedNavPath_When_Asked_Then_ReturnsTheNewPath", () => {
            siteConfig.navigation[1].path = "/Work";

            expect(getSectionPath("projects")).toBe("/Work");
        });

        afterEach(() => {
            siteConfig.navigation[1].path = "/Projects";
        });
    });

    describe("requireSection", () => {
        it("Given_SectionIsOn_When_Required_Then_NotFoundIsNotCalled", () => {
            requireSection("projects");

            expect(notFound).not.toHaveBeenCalled();
        });

        it("Given_SectionIsOff_When_Required_Then_NotFoundIsCalled", () => {
            setSections(false, true);

            requireSection("projects");

            expect(notFound).toHaveBeenCalledTimes(1);
        });
    });
});
