import {render, screen} from "@testing-library/react";
import {notFound} from "next/navigation";
import {siteConfig} from "@/site.config";
import {getAllProjects} from "@/app/_utilities/projects";
import ProjectDetailPage, {generateMetadata, generateStaticParams} from "./page";

jest.mock("next/navigation", () => ({
    notFound: jest.fn(() => {
        throw new Error("NEXT_NOT_FOUND");
    }),
}));

describe("ProjectDetailPage (/Projects/[slug])", () => {
    const firstProject = getAllProjects()[0];

    afterEach(() => {
        siteConfig.sections.projects = true;
        jest.clearAllMocks();
    });

    it("Given_ProjectsInUserData_When_GenerateStaticParamsRuns_Then_AllProjectSlugsAreReturned", () => {
        expect(generateStaticParams()).toEqual(getAllProjects().map((project) => ({slug: project.slug})));
    });

    it("Given_AValidSlug_When_GenerateMetadataRuns_Then_CanonicalPointsToTheProjectRoute", async () => {
        const metadata = await generateMetadata({params: Promise.resolve({slug: firstProject.slug})});

        expect(metadata.alternates?.canonical).toBe(`/Projects/${firstProject.slug}`);
    });

    it("Given_AValidSlug_When_GenerateMetadataRuns_Then_OpenGraphUrlPointsToTheProjectRoute", async () => {
        const metadata = await generateMetadata({params: Promise.resolve({slug: firstProject.slug})});

        expect(metadata.openGraph?.url).toBe(`/Projects/${firstProject.slug}`);
    });

    it("Given_AnUnknownSlug_When_GenerateMetadataRuns_Then_CanonicalIsOmitted", async () => {
        const metadata = await generateMetadata({params: Promise.resolve({slug: "does-not-exist"})});

        expect(metadata.alternates).toBeUndefined();
    });

    it("Given_AnUnknownSlug_When_GenerateMetadataRuns_Then_OpenGraphUrlIsOmitted", async () => {
        const metadata = await generateMetadata({params: Promise.resolve({slug: "does-not-exist"})});

        expect(metadata.openGraph?.url).toBeUndefined();
    });

    it("Given_ProjectsSectionSwitchedOff_When_GenerateMetadataRuns_Then_CanonicalIsOmitted", async () => {
        siteConfig.sections.projects = false;
        const metadata = await generateMetadata({params: Promise.resolve({slug: firstProject.slug})});

        expect(metadata.alternates).toBeUndefined();
    });

    it("Given_AValidSlug_When_PageIsRendered_Then_ProjectTitleIsDisplayedAsH1", async () => {
        const element = await ProjectDetailPage({params: Promise.resolve({slug: firstProject.slug})});
        render(element);

        expect(screen.getByRole("heading", {level: 1, name: firstProject.title})).toBeInTheDocument();
    });

    it("Given_AnUnknownSlug_When_PageIsRendered_Then_NotFoundIsCalled", async () => {
        await expect(
            ProjectDetailPage({params: Promise.resolve({slug: "does-not-exist"})}),
        ).rejects.toThrow("NEXT_NOT_FOUND");
    });

    it("Given_ProjectsSectionSwitchedOff_When_PageIsRendered_Then_NotFoundIsTriggered", async () => {
        siteConfig.sections.projects = false;

        await ProjectDetailPage({params: Promise.resolve({slug: firstProject.slug})}).catch(() => undefined);

        expect(notFound).toHaveBeenCalled();
    });
});
