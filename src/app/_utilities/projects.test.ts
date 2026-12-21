import {faGithub} from "@fortawesome/free-brands-svg-icons";
import {faGlobe} from "@fortawesome/free-solid-svg-icons";
import {user} from "../../../data/user";
import type {IProjectInfo, IUserData} from "@/app/_models/user";
import {
    getAdjacentProjects,
    getAllProjects,
    getProjectActionLinks,
    getProjectBySlug,
    getProjectPath,
    getProjectSeo,
} from "./projects";

const makeProject = (overrides: Partial<IProjectInfo> = {}): IProjectInfo => ({
    id: "p-1",
    slug: "sample-project",
    title: "Sample Project",
    description: "A concise description.",
    toolList: ["TypeScript"],
    urlList: [],
    images: [],
    ...overrides,
});

const sampleData = {
    projects: [makeProject({id: "1", slug: "first", title: "First"})],
    subprojects: [
        makeProject({id: "2", slug: "second", title: "Second"}),
        makeProject({id: "3", slug: "third", title: "Third"}),
    ],
} as unknown as IUserData;

describe("projects utilities", () => {
    it("Given_DefaultUserData_When_AllProjectsAreFetched_Then_EveryProjectHasAUrlSafeSlug", () => {
        const allValid = getAllProjects(user).every((project) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug));

        expect(allValid).toBe(true);
    });

    it("Given_DefaultUserData_When_AllProjectsAreFetched_Then_AllSlugsAreUnique", () => {
        const slugs = getAllProjects(user).map((project) => project.slug);

        expect(new Set(slugs).size).toBe(slugs.length);
    });

    it("Given_FeaturedAndSubprojects_When_GetAllProjectsIsCalled_Then_FeaturedProjectsComeFirst", () => {
        expect(getAllProjects(sampleData).map((project) => project.slug)).toEqual(["first", "second", "third"]);
    });

    it("Given_AKnownSlug_When_GetProjectBySlugIsCalled_Then_TheMatchingProjectIsReturned", () => {
        expect(getProjectBySlug("second", sampleData)?.title).toBe("Second");
    });

    it("Given_AnUnknownSlug_When_GetProjectBySlugIsCalled_Then_UndefinedIsReturned", () => {
        expect(getProjectBySlug("missing-slug", sampleData)).toBeUndefined();
    });

    it("Given_TheFirstProject_When_AdjacentProjectsAreLookedUp_Then_PreviousIsNull", () => {
        expect(getAdjacentProjects("first", sampleData).previous).toBeNull();
    });

    it("Given_TheFirstProject_When_AdjacentProjectsAreLookedUp_Then_NextIsTheSecondProject", () => {
        expect(getAdjacentProjects("first", sampleData).next?.slug).toBe("second");
    });

    it("Given_AMiddleProject_When_AdjacentProjectsAreLookedUp_Then_PreviousIsThePriorProject", () => {
        expect(getAdjacentProjects("second", sampleData).previous?.slug).toBe("first");
    });

    it("Given_TheLastProject_When_AdjacentProjectsAreLookedUp_Then_NextIsNull", () => {
        expect(getAdjacentProjects("third", sampleData).next).toBeNull();
    });

    it("Given_AnUnknownSlug_When_AdjacentProjectsAreLookedUp_Then_BothNeighborsAreNull", () => {
        expect(getAdjacentProjects("unknown", sampleData)).toEqual({previous: null, next: null});
    });

    it("Given_ASlug_When_GetProjectPathIsCalled_Then_ItBuildsTheProjectsRoute", () => {
        expect(getProjectPath("personal-fintech-app")).toBe("/Projects/personal-fintech-app");
    });

    it("Given_AProject_When_GetProjectSeoIsCalled_Then_ItUsesTheProjectTitleDescriptionAndPath", () => {
        const project = makeProject({slug: "demo", title: "Demo App", description: "Demo summary."});

        expect(getProjectSeo(project)).toEqual({
            title: "Demo App",
            description: "Demo summary.",
            path: "/Projects/demo",
        });
    });

    it("Given_AProjectWithExplicitCaseStudyUrls_When_ActionLinksAreResolved_Then_ExplicitUrlsTakePrecedence", () => {
        const project = makeProject({
            urlList: [{name: "github", url: "https://github.com/old", icon: faGithub}],
            caseStudy: {
                liveUrl: "https://demo.example.com",
                codeUrl: "https://github.com/new",
                links: [{label: "API Docs", url: "https://docs.example.com"}],
            },
        });

        expect(getProjectActionLinks(project)).toEqual({
            liveUrl: "https://demo.example.com",
            codeUrl: "https://github.com/new",
            extraLinks: [{label: "API Docs", url: "https://docs.example.com"}],
        });
    });

    it("Given_AProjectWithUrlListOnly_When_ActionLinksAreResolved_Then_LiveAndSourceUrlsAreInferred", () => {
        const project = makeProject({
            urlList: [
                {name: "live", url: "https://app.example.com", icon: faGlobe},
                {name: "github", url: "https://github.com/example/app", icon: faGithub},
            ],
        });

        expect(getProjectActionLinks(project)).toEqual({
            liveUrl: "https://app.example.com",
            codeUrl: "https://github.com/example/app",
            extraLinks: [],
        });
    });

    it("Given_AProjectWithBlankExtraLinks_When_ActionLinksAreResolved_Then_BlankEntriesAreFilteredOut", () => {
        const project = makeProject({
            caseStudy: {
                links: [
                    {label: "  ", url: "https://example.com"},
                    {label: "Docs", url: "   "},
                ],
            },
        });

        expect(getProjectActionLinks(project).extraLinks).toEqual([]);
    });
});
