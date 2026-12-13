import React from "react";
import {render, screen} from "@testing-library/react";
import Header from "./Header";
import type {IUserData} from "@/app/_models/user";
import type {INavigation} from "@/app/_models/navigation";
import type {ISiteConfig} from "@/app/_models/siteConfig";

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

const profileMain = {profile: {name: "Test"}} as IUserData;

const configWith = (projects: boolean, contact: boolean): Pick<ISiteConfig, "sections" | "navigation"> => ({
    sections: {about: true, experience: true, projects, articles: true, contact},
    navigation: [
        {label: "Home Base", path: "/AboutMe", section: "about"},
        {label: "Work", path: "/Projects", section: "projects"},
        {label: "Reach Out", path: "/Contact", section: "contact"},
    ],
});

describe("Header", () => {
    it("Given_AllSectionsOn_When_Rendered_Then_NavLinksComeFromConfig", () => {
        render(<Header profileMain={profileMain} config={configWith(true, true)}/>);

        expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual(["Home Base", "Work", "Reach Out"]);
    });

    it("Given_ConfigNavPath_When_Rendered_Then_LinkUsesThatPath", () => {
        render(<Header profileMain={profileMain} config={configWith(true, true)}/>);

        expect(screen.getByText("Work")).toHaveAttribute("href", "/Projects");
    });

    it("Given_ProjectsOff_When_Rendered_Then_ProjectsNavItemIsNotRendered", () => {
        render(<Header profileMain={profileMain} config={configWith(false, true)}/>);

        expect(screen.queryByText("Work")).not.toBeInTheDocument();
    });

    it("Given_ContactOff_When_Rendered_Then_ContactNavItemIsNotRendered", () => {
        render(<Header profileMain={profileMain} config={configWith(true, false)}/>);

        expect(screen.queryByText("Reach Out")).not.toBeInTheDocument();
    });

    it("Given_ProjectsOff_When_Rendered_Then_OtherNavItemsStay", () => {
        render(<Header profileMain={profileMain} config={configWith(false, true)}/>);

        expect(screen.getByText("Reach Out")).toBeInTheDocument();
    });
});
