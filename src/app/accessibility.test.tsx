import React from "react";
import {render, screen} from "@testing-library/react";
import NavBar from "@/app/_components/ui/NavBar";
import SocialMediaIcons from "@/app/_components/ui/Footer/SocialMediaIcons";
import AboutMe from "@/app/_features/profile/AboutMe";
import ProjectInfoLinks from "@/app/_features/profile/FeaturedProject/Standard/ProjectInfoLinks";
import ProjectTileInfo from "@/app/_features/profile/OtherProjects/Standard/ProjectTileInfo";
import MainContainer from "@/app/_components/common/MainContainer";
import AboutMePage from "@/app/(public)/AboutMe/page";
import ExperiencePage from "@/app/(public)/Experience/page";
import ProjectsPage from "@/app/(public)/Projects/page";
import ArticlesPage from "@/app/(public)/Articles/page";
import ContactPage from "@/app/(public)/Contact/page";
import Home from "@/app/page";
import NotFound from "@/app/not-found";
import ErrorPage from "@/app/error";
import {siteConfig} from "@/site.config";
import {user} from "../../data/user";
import {faGithub, faLinkedin} from "@fortawesome/free-brands-svg-icons";
import type {IProjectInfo, ISocialInfo, IUrl} from "@/app/_models/user";

jest.mock("next/navigation", () => ({
    usePathname: () => "/",
    notFound: () => {
        throw new Error("notFound");
    },
}));

jest.mock("next-themes", () => ({
    useTheme: () => ({systemTheme: "light", theme: "light", setTheme: jest.fn()}),
}));

const githubLink = (name: string, url = "https://github.com/example/repo"): IUrl => ({name, url, icon: faGithub});

const project = (title: string, urlList: IUrl[]): IProjectInfo => ({
    id: title,
    slug: title.toLowerCase().replace(/\s+/g, "-"),
    title,
    description: "Description",
    toolList: [],
    urlList,
    images: [],
});

const headingLevels = () =>
    screen.getAllByRole("heading").map((heading) => Number(heading.tagName.substring(1)));

describe("Accessible names", () => {
    it("Given_TheLightTheme_When_TheNavBarIsRendered_Then_TheThemeToggleHasAnAccessibleName", () => {
        render(<NavBar navigations={[]} showThemeChange={true}/>);

        expect(screen.getByRole("button", {name: "Switch to dark mode"})).toBeInTheDocument();
    });

    it("Given_TheNavBar_When_Rendered_Then_TheBurgerButtonHasAnAccessibleName", () => {
        render(<NavBar navigations={[]} showThemeChange={true}/>);

        expect(screen.getByRole("button", {name: "Open navigation menu"})).toBeInTheDocument();
    });

    it("Given_TheNavBar_When_Rendered_Then_TheLogoLinkIsNamedAsTheSiteHome", () => {
        render(<NavBar navigations={[]} showThemeChange={true}/>);

        expect(screen.getByRole("link", {name: `${siteConfig.site.name} home`})).toHaveAttribute("href", "/");
    });

    it("Given_SocialLinks_When_TheFooterIconsAreRendered_Then_EachIconLinkIsNamedAfterItsNetwork", () => {
        const socials: ISocialInfo[] = [
            {id: "1", name: "GitHub", url: "https://github.com/example", icon: faGithub},
            {id: "2", name: "LinkedIn", url: "https://linkedin.com/in/example", icon: faLinkedin},
        ];
        render(<SocialMediaIcons socialMedia={socials}/>);

        expect(screen.getAllByRole("link").map((link) => link.getAttribute("aria-label"))).toEqual(["GitHub", "LinkedIn"]);
    });

    it("Given_ASocialLinkWithABlankName_When_TheFooterIconsAreRendered_Then_TheIconLinkStillHasAName", () => {
        render(<SocialMediaIcons socialMedia={[{id: "1", name: "  ", url: "https://example.com", icon: faGithub}]}/>);

        expect(screen.getByRole("link", {name: "Social media profile"})).toBeInTheDocument();
    });

    it("Given_AProjectWithOneSourceLink_When_TheFeaturedLinksAreRendered_Then_TheLinkNamesTheProjectSource", () => {
        render(<ProjectInfoLinks urlList={[githubLink("github")]} projectTitle="Fintech App"/>);

        expect(screen.getByRole("link", {name: "View Fintech App source code on GitHub"})).toBeInTheDocument();
    });

    it("Given_AProjectWithTwoSourceLinks_When_TheTileLinksAreRendered_Then_TheSecondLinkIsNumbered", () => {
        render(<ProjectTileInfo project={project("Can of Books", [githubLink("github1"), githubLink("github2")])}/>);

        expect(screen.getByRole("link", {name: "Code: View Can of Books source code on GitHub (2) (opens in a new tab)"})).toBeInTheDocument();
    });

    it("Given_AProjectWithALiveDemoLink_When_TheTileLinksAreRendered_Then_TheLinkNamesTheLiveDemo", () => {
        render(<ProjectTileInfo project={project("Demo App", [{name: "live", url: "https://demo.example.com", icon: faGithub}])}/>);

        expect(screen.getByRole("link", {name: "Live: Open Demo App live demo (opens in a new tab)"})).toBeInTheDocument();
    });

    it("Given_TheAboutMeSection_When_Rendered_Then_ThePortraitHasDescriptiveAltText", () => {
        render(<AboutMe aboutMe={user.aboutMe}/>);

        expect(screen.getByRole("img")).toHaveAttribute("alt", `Portrait of ${user.profile.name}`);
    });
});

describe("Main landmark", () => {
    it("Given_TheMainContainer_When_Rendered_Then_TheMainLandmarkIsTheSkipLinkTarget", () => {
        render(<MainContainer>Content</MainContainer>);

        expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
    });

    it("Given_TheMainContainer_When_Rendered_Then_TheMainLandmarkCanReceiveProgrammaticFocus", () => {
        render(<MainContainer>Content</MainContainer>);

        expect(screen.getByRole("main")).toHaveAttribute("tabindex", "-1");
    });
});

describe("Headings per page", () => {
    // Articles is switched off for v1; switch it on here so the page itself can still be checked.
    beforeEach(() => {
        siteConfig.sections.articles = true;
    });

    afterEach(() => {
        siteConfig.sections.articles = false;
    });

    const pages: [string, React.ReactElement][] = [
        ["Home", <Home key="home"/>],
        ["AboutMe", <AboutMePage key="about"/>],
        ["Experience", <ExperiencePage key="experience"/>],
        ["Projects", <ProjectsPage key="projects"/>],
        ["Articles", <ArticlesPage key="articles"/>],
        ["Contact", <ContactPage key="contact"/>],
        ["NotFound", <NotFound key="notfound"/>],
        ["Error", <ErrorPage key="error" error={new Error("boom")} reset={() => undefined}/>],
    ];

    it.each(pages)("Given_The%sPage_When_Rendered_Then_ItHasExactlyOneH1", (_name, element) => {
        render(element);

        expect(screen.getAllByRole("heading", {level: 1})).toHaveLength(1);
    });

    it.each(pages)("Given_The%sPage_When_Rendered_Then_NoHeadingLevelIsSkipped", (_name, element) => {
        render(element);
        const levels = headingLevels();
        const skipped = levels.some((level, index) => index > 0 && level > Math.max(...levels.slice(0, index)) + 1);

        expect(skipped).toBe(false);
    });
});
