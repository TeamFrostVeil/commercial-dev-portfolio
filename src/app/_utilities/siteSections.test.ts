import {getEnabledNavigation, isSectionEnabled, requireSection} from "./siteSections";
import {notFound} from "next/navigation";
import type {ISiteConfig} from "@/app/_models/siteConfig";

jest.mock("next/navigation", () => ({notFound: jest.fn()}));

type TestConfig = Pick<ISiteConfig, "sections" | "navigation">;

const buildConfig = (projects = true, contact = true): TestConfig => ({
    sections: {about: true, experience: true, projects, articles: true, contact},
    navigation: [
        {label: "About", path: "/AboutMe", section: "about"},
        {label: "Projects", path: "/Projects", section: "projects"},
        {label: "Contact", path: "/Contact", section: "contact"},
    ],
});

describe("isSectionEnabled", () => {
    it("Given_SectionIsOn_When_Checked_Then_ReturnsTrue", () => {
        expect(isSectionEnabled("projects", buildConfig(true))).toBe(true);
    });

    it("Given_SectionIsOff_When_Checked_Then_ReturnsFalse", () => {
        expect(isSectionEnabled("projects", buildConfig(false))).toBe(false);
    });
});

describe("getEnabledNavigation", () => {
    it("Given_AllSectionsOn_When_Built_Then_ReturnsEveryItemInOrder", () => {
        const labels = getEnabledNavigation(buildConfig()).map((item) => item.label);

        expect(labels).toEqual(["About", "Projects", "Contact"]);
    });

    it("Given_ProjectsOff_When_Built_Then_ProjectsIsLeftOut", () => {
        const labels = getEnabledNavigation(buildConfig(false)).map((item) => item.label);

        expect(labels).toEqual(["About", "Contact"]);
    });

    it("Given_ContactOff_When_Built_Then_ContactIsLeftOut", () => {
        const labels = getEnabledNavigation(buildConfig(true, false)).map((item) => item.label);

        expect(labels).toEqual(["About", "Projects"]);
    });

    it("Given_ANavItem_When_Built_Then_ItKeepsOnlyLabelAndPath", () => {
        expect(getEnabledNavigation(buildConfig())[0]).toEqual({label: "About", path: "/AboutMe"});
    });
});

describe("requireSection", () => {
    beforeEach(() => {
        jest.mocked(notFound).mockClear();
    });

    it("Given_SectionIsOn_When_Required_Then_NotFoundIsNotCalled", () => {
        requireSection("projects", buildConfig(true));

        expect(notFound).not.toHaveBeenCalled();
    });

    it("Given_SectionIsOff_When_Required_Then_NotFoundIsCalled", () => {
        requireSection("projects", buildConfig(false));

        expect(notFound).toHaveBeenCalledTimes(1);
    });
});
