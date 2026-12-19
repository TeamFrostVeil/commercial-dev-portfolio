import React from "react";
import {render, screen} from "@testing-library/react";
import Header from "./Header";
import {siteConfig} from "@/site.config";
import type {IUserData} from "@/app/_models/user";
import type {INavigation} from "@/app/_models/navigation";

jest.mock("./NavBar", () => ({
    __esModule: true,
    default: ({navigations}: { navigations: INavigation[] }) => (
        <nav>
            {navigations.map((item) => (
                <a key={item.path} href={item.path}>{item.label}</a>
            ))}
        </nav>
    ),
}));

jest.mock("@/site.config", () => ({
    siteConfig: {
        site: {
            name: "Test Portfolio",
            logo: {image: "/logo.png", alt: "Test Logo"},
        },
        sections: {about: true, experience: true, projects: true, articles: true, contact: true},
        navigation: [
            {label: "Home Base", path: "/AboutMe", section: "about"},
            {label: "Work", path: "/Projects", section: "projects"},
            {label: "Reach Out", path: "/Contact", section: "contact"},
        ],
    },
}));

const profileMain = {profile: {name: "Test"}} as IUserData;

const setSections = (projects: boolean, contact: boolean) => {
    siteConfig.sections.projects = projects;
    siteConfig.sections.contact = contact;
};

describe("Header", () => {
    beforeEach(() => setSections(true, true));

    it("Given_AllSectionsOn_When_Rendered_Then_NavLinksComeFromConfig", () => {
        render(<Header profileMain={profileMain}/>);

        expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual(["Home Base", "Work", "Reach Out"]);
    });

    it("Given_ConfigNavPath_When_Rendered_Then_LinkUsesThatPath", () => {
        render(<Header profileMain={profileMain}/>);

        expect(screen.getByText("Work")).toHaveAttribute("href", "/Projects");
    });

    it("Given_ProjectsOff_When_Rendered_Then_ProjectsNavItemIsNotRendered", () => {
        setSections(false, true);

        render(<Header profileMain={profileMain}/>);

        expect(screen.queryByText("Work")).not.toBeInTheDocument();
    });

    it("Given_ContactOff_When_Rendered_Then_ContactNavItemIsNotRendered", () => {
        setSections(true, false);

        render(<Header profileMain={profileMain}/>);

        expect(screen.queryByText("Reach Out")).not.toBeInTheDocument();
    });

    it("Given_ProjectsOff_When_Rendered_Then_OtherNavItemsStay", () => {
        setSections(false, true);

        render(<Header profileMain={profileMain}/>);

        expect(screen.getByText("Reach Out")).toBeInTheDocument();
    });
});
