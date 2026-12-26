import React from "react";
import {fireEvent, render, screen, within} from "@testing-library/react";
import {faGithub} from "@fortawesome/free-brands-svg-icons";
import ProjectImageCarousel from "./FeaturedProject/Standard/ProjectImageCarousel";
import ProjectTile from "./OtherProjects/Standard/ProjectTile";
import ProjectTileInfo from "./OtherProjects/Standard/ProjectTileInfo";
import OtherProjects from "./OtherProjects/OtherProjects";
import ProjectLabeledLinks, {getProjectLinkShortText} from "./OtherProjects/Standard/ProjectLabeledLinks";
import ProjectStackPills from "./OtherProjects/Standard/ProjectStackPills";
import ProjectHeroMedia from "@/app/_features/projects/ProjectHeroMedia";
import {getProjectTeaser} from "@/app/_utilities/projectSummary";
import type {IImageData, IProjectInfo, IUrl} from "@/app/_models/user";

const image = (name: string): IImageData => ({image: {src: "/" + name + ".png", width: 16, height: 10}, alt: name});
const slides = [image("first"), image("second"), image("third")];
const github = (name: string, url: string): IUrl => ({name, url, icon: faGithub});

const project = (overrides: Partial<IProjectInfo> = {}): IProjectInfo => ({
    id: "p1",
    slug: "project-one",
    title: "Project one",
    description: "Full project description",
    toolList: ["React", "Node.js", "Auth0", "MongoDB", "VS Code"],
    urlList: [github("github", "https://github.com/example/p1")],
    images: [image("only")],
    ...overrides,
});

const shownAlt = (scope: HTMLElement) => within(scope).getAllByRole("img")[0].getAttribute("alt");

describe("ProjectImageCarousel focus-scoped keyboard navigation", () => {
    const renderPair = () => {
        render(
            <>
                <ProjectImageCarousel images={slides} label="Alpha"/>
                <ProjectImageCarousel images={slides} label="Beta"/>
            </>,
        );
        return {
            alpha: screen.getByRole("region", {name: "Alpha images"}),
            beta: screen.getByRole("region", {name: "Beta images"}),
        };
    };

    it("Given_TwoCarousels_When_ArrowRightIsPressedOnAlpha_Then_AlphaAdvances", () => {
        const {alpha} = renderPair();
        fireEvent.keyDown(alpha, {key: "ArrowRight"});

        expect(shownAlt(alpha)).toBe("second");
    });

    it("Given_TwoCarousels_When_ArrowRightIsPressedOnAlpha_Then_BetaStaysOnTheFirstImage", () => {
        const {alpha, beta} = renderPair();
        fireEvent.keyDown(alpha, {key: "ArrowRight"});

        expect(shownAlt(beta)).toBe("first");
    });

    it("Given_TwoCarousels_When_ArrowRightIsPressedOnTheWindow_Then_AlphaStaysOnTheFirstImage", () => {
        const {alpha} = renderPair();
        fireEvent.keyDown(window, {key: "ArrowRight"});

        expect(shownAlt(alpha)).toBe("first");
    });

    it("Given_TwoCarousels_When_ArrowLeftIsPressedOnTheWindow_Then_BetaStaysOnTheFirstImage", () => {
        const {beta} = renderPair();
        fireEvent.keyDown(window, {key: "ArrowLeft"});

        expect(shownAlt(beta)).toBe("first");
    });

    it("Given_ACarousel_When_Rendered_Then_ItIsFocusable", () => {
        render(<ProjectImageCarousel images={slides} label="Alpha"/>);

        expect(screen.getByRole("region", {name: "Alpha images"})).toHaveAttribute("tabindex", "0");
    });

    it("Given_ACarousel_When_Rendered_Then_ItHasTheCarouselRoleDescription", () => {
        render(<ProjectImageCarousel images={slides} label="Alpha"/>);

        expect(screen.getByRole("region", {name: "Alpha images"})).toHaveAttribute("aria-roledescription", "carousel");
    });

    it("Given_ACarousel_When_Rendered_Then_VerticalTouchScrollingIsAllowed", () => {
        render(<ProjectImageCarousel images={slides} label="Alpha"/>);

        expect(screen.getByRole("region", {name: "Alpha images"})).toHaveClass("touch-pan-y");
    });

    it("Given_ACarousel_When_Rendered_Then_APoliteLiveStatusAnnouncesTheSlide", () => {
        render(<ProjectImageCarousel images={slides} label="Alpha"/>);

        expect(screen.getByText("Image 1 of 3")).toHaveAttribute("aria-live", "polite");
    });

    it("Given_ACarousel_When_NextIsClicked_Then_TheCounterPillShowsTwoOfThree", () => {
        render(<ProjectImageCarousel images={slides} label="Alpha"/>);
        fireEvent.click(screen.getByRole("button", {name: "Next image for Alpha"}));

        expect(screen.getByText("2 / 3")).toBeInTheDocument();
    });

    it("Given_ACarousel_When_Rendered_Then_TheCounterPillUsesTheTranslucentBlackBackground", () => {
        render(<ProjectImageCarousel images={slides} label="Alpha"/>);

        expect(screen.getByText("1 / 3")).toHaveClass("bg-black/60");
    });
});

describe("ProjectImageCarousel swipe", () => {
    const swipe = (element: HTMLElement, from: number, to: number) => {
        fireEvent.touchStart(element, {touches: [{clientX: from}]});
        fireEvent.touchEnd(element, {changedTouches: [{clientX: to}]});
    };

    it("Given_ACarousel_When_SwipedLeft_Then_TheNextImageIsShown", () => {
        render(<ProjectImageCarousel images={slides} label="Alpha"/>);
        swipe(screen.getByRole("region", {name: "Alpha images"}), 200, 100);

        expect(shownAlt(screen.getByRole("region", {name: "Alpha images"}))).toBe("second");
    });

    it("Given_ACarousel_When_SwipedRight_Then_ThePreviousImageIsShown", () => {
        render(<ProjectImageCarousel images={slides} label="Alpha"/>);
        swipe(screen.getByRole("region", {name: "Alpha images"}), 100, 200);

        expect(shownAlt(screen.getByRole("region", {name: "Alpha images"}))).toBe("third");
    });

    it("Given_ACarousel_When_TheSwipeIsShorterThanTheThreshold_Then_TheImageStays", () => {
        render(<ProjectImageCarousel images={slides} label="Alpha"/>);
        swipe(screen.getByRole("region", {name: "Alpha images"}), 200, 180);

        expect(shownAlt(screen.getByRole("region", {name: "Alpha images"}))).toBe("first");
    });

    it("Given_ASingleImageCarousel_When_SwipedLeft_Then_TheImageStays", () => {
        render(<ProjectImageCarousel images={[image("only")]} label="Alpha"/>);
        swipe(screen.getByRole("region", {name: "Alpha images"}), 200, 50);

        expect(shownAlt(screen.getByRole("region", {name: "Alpha images"}))).toBe("only");
    });
});

describe("ProjectImageCarousel variants and single-image hiding", () => {
    it("Given_TheFullVariant_When_Rendered_Then_TheImageIsContained", () => {
        render(<ProjectImageCarousel images={slides} label="Alpha" variant="full"/>);

        expect(screen.getAllByRole("img")[0]).toHaveClass("object-contain");
    });

    it("Given_TheCompactVariant_When_Rendered_Then_TheImageCoversTheFrame", () => {
        render(<ProjectImageCarousel images={slides} label="Alpha" variant="compact"/>);

        expect(screen.getAllByRole("img")[0]).toHaveClass("object-cover");
    });

    it("Given_ASingleImage_When_Rendered_Then_TheCounterPillIsOmitted", () => {
        render(<ProjectImageCarousel images={[image("only")]} label="Alpha"/>);

        expect(screen.queryByText("1 / 1")).not.toBeInTheDocument();
    });

    it("Given_ASingleImage_When_Rendered_Then_TheCarouselIsNotInTheTabOrder", () => {
        render(<ProjectImageCarousel images={[image("only")]} label="Alpha"/>);

        expect(screen.getByRole("region", {name: "Alpha images"})).not.toHaveAttribute("tabindex");
    });

    it("Given_ASingleImage_When_ArrowRightIsPressed_Then_TheImageStays", () => {
        render(<ProjectImageCarousel images={[image("only")]} label="Alpha"/>);
        fireEvent.keyDown(screen.getByRole("region", {name: "Alpha images"}), {key: "ArrowRight"});

        expect(screen.getByAltText("only")).toBeInTheDocument();
    });

    it("Given_NoImages_When_Rendered_Then_NoControlsAreShown", () => {
        render(<ProjectImageCarousel images={[]} label="Alpha"/>);

        expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
});

describe("ProjectHeroMedia reuse", () => {
    it("Given_TheHero_When_Rendered_Then_ItUsesTheSharedFullCarousel", () => {
        render(<ProjectHeroMedia images={slides} title="Hero Project"/>);

        expect(screen.getByRole("region", {name: "Hero Project images"})).toHaveAttribute("data-variant", "full");
    });

    it("Given_TheHero_When_ArrowRightIsPressedOnTheWindow_Then_TheFirstImageStays", () => {
        render(<ProjectHeroMedia images={slides} title="Hero Project"/>);
        fireEvent.keyDown(window, {key: "ArrowRight"});

        expect(screen.getByAltText("first")).toBeInTheDocument();
    });

    it("Given_TheHero_When_ArrowRightIsPressedOnTheCarousel_Then_TheSecondImageIsShown", () => {
        render(<ProjectHeroMedia images={slides} title="Hero Project"/>);
        fireEvent.keyDown(screen.getByRole("region", {name: "Hero Project images"}), {key: "ArrowRight"});

        expect(screen.getByAltText("second")).toBeInTheDocument();
    });
});

describe("Compact project cards", () => {
    it("Given_AProjectTile_When_Rendered_Then_TheCardUsesTheCompactCarousel", () => {
        render(<ProjectTile project={project()}/>);

        expect(screen.getByRole("region", {name: "Project one images"})).toHaveAttribute("data-variant", "compact");
    });

    it("Given_AProjectTile_When_Rendered_Then_TheCardItselfIsNotALink", () => {
        const {container} = render(<ProjectTile project={project()}/>);

        expect(container.querySelector("a article, article > a")).toBeNull();
    });

    it("Given_AProjectTile_When_Rendered_Then_TheOrphanSpanClassesAreApplied", () => {
        render(<ProjectTile project={project()}/>);

        expect(screen.getByRole("article")).toHaveClass("sm:last:odd:col-span-2", "lg:last:odd:col-span-1");
    });

    it("Given_AProjectWithoutImages_When_TheTileIsRendered_Then_TheFallbackIsShown", () => {
        render(<ProjectTile project={project({images: []})}/>);

        expect(screen.getByText("No preview available")).toBeInTheDocument();
    });

    it("Given_OtherProjects_When_Rendered_Then_TheResponsiveGridClassesAreKept", () => {
        const {container} = render(<OtherProjects projectWorks={[project()]}/>);

        expect(container.firstChild).toHaveClass("grid-cols-1", "sm:grid-cols-2", "lg:grid-cols-3");
    });

    it("Given_AProjectTile_When_Rendered_Then_TheTeaserIsClampedToTwoLines", () => {
        render(<ProjectTileInfo project={project()}/>);

        expect(screen.getByText("Full project description")).toHaveClass("line-clamp-2");
    });

    it("Given_AProjectTile_When_Rendered_Then_AtMostFourStackPillsAreShown", () => {
        render(<ProjectTileInfo project={project()}/>);

        expect(screen.getAllByRole("listitem")).toHaveLength(5);
    });

    it("Given_AProjectTile_When_Rendered_Then_TheDetailsButtonIsShown", () => {
        render(<ProjectTileInfo project={project()}/>);

        expect(screen.getByRole("button", {name: "Details + for Project one"})).toHaveTextContent("Details +");
    });

    it("Given_AProjectWithASummary_When_TheTeaserIsRead_Then_TheSummaryIsUsed", () => {
        expect(getProjectTeaser({...project(), summary: "Short summary"})).toBe("Short summary");
    });

    it("Given_AProjectWithABlankSummary_When_TheTeaserIsRead_Then_TheDescriptionIsUsed", () => {
        expect(getProjectTeaser({...project(), summary: "   "})).toBe("Full project description");
    });

    it("Given_AProjectWithoutASummary_When_TheTeaserIsRead_Then_TheDescriptionIsUsed", () => {
        expect(getProjectTeaser(project())).toBe("Full project description");
    });

    it("Given_AnEmptyToolList_When_ThePillsAreRendered_Then_NothingIsShown", () => {
        const {container} = render(<ProjectStackPills toolList={[]}/>);

        expect(container).toBeEmptyDOMElement();
    });
});

describe("Labeled project links", () => {
    it("Given_ALiveLink_When_TheShortTextIsRead_Then_ItIsLive", () => {
        const live = {name: "live", url: "https://demo.example.com", icon: faGithub};

        expect(getProjectLinkShortText(live, [live])).toBe("Live");
    });

    it("Given_ASingleSourceLink_When_TheShortTextIsRead_Then_ItIsCode", () => {
        const code = github("github", "https://github.com/example/p1");

        expect(getProjectLinkShortText(code, [code])).toBe("Code");
    });

    it("Given_AFrontendRepoLink_When_TheShortTextIsRead_Then_ItIsFrontend", () => {
        const fe = github("github2", "https://github.com/940s/speed_typing_fe");

        expect(getProjectLinkShortText(fe, [github("github1", "https://github.com/940s/speed_typing"), fe])).toBe("Frontend");
    });

    it("Given_ABackendRepoBesideAFrontendRepo_When_TheShortTextIsRead_Then_ItIsBackend", () => {
        const be = github("github1", "https://github.com/940s/speed_typing");
        const fe = github("github2", "https://github.com/940s/speed_typing_fe");

        expect(getProjectLinkShortText(be, [be, fe])).toBe("Backend");
    });

    it("Given_ALinkNamedBackend_When_TheShortTextIsRead_Then_ItIsBackend", () => {
        const be = github("backend", "https://github.com/example/api");

        expect(getProjectLinkShortText(be, [be])).toBe("Backend");
    });

    it("Given_TwoPlainSourceLinks_When_TheShortTextIsRead_Then_ItIsCode", () => {
        const a = github("github1", "https://github.com/example/one");
        const b = github("github2", "https://github.com/example/two");

        expect(getProjectLinkShortText(a, [a, b])).toBe("Code");
    });

    it("Given_ASourceLink_When_Rendered_Then_TheVisibleTextIsCode", () => {
        render(<ProjectLabeledLinks urlList={[github("github", "https://github.com/example/p1")]} projectTitle="Project one"/>);

        expect(screen.getByText("Code")).toBeInTheDocument();
    });

    it("Given_ASourceLink_When_Rendered_Then_ItOpensInANewTabSafely", () => {
        render(<ProjectLabeledLinks urlList={[github("github", "https://github.com/example/p1")]} projectTitle="Project one"/>);

        expect(screen.getByRole("link")).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("Given_NoLinks_When_Rendered_Then_NothingIsShown", () => {
        const {container} = render(<ProjectLabeledLinks urlList={[]} projectTitle="Project one"/>);

        expect(container).toBeEmptyDOMElement();
    });
});

describe("Details dialog", () => {
    const openDetails = (p: IProjectInfo = project()) => {
        render(<ProjectTileInfo project={p}/>);
        const trigger = screen.getByRole("button", {name: "Details + for Project one"});
        trigger.focus();
        fireEvent.click(trigger);
        return trigger;
    };

    it("Given_AClosedCard_When_Rendered_Then_NoDialogIsShown", () => {
        render(<ProjectTileInfo project={project()}/>);

        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("Given_ACard_When_DetailsIsClicked_Then_AModalDialogIsShown", () => {
        openDetails();

        expect(screen.getByRole("dialog")).toHaveAttribute("aria-modal", "true");
    });

    it("Given_AnOpenDialog_When_Rendered_Then_ItIsLabelledByTheProjectTitle", () => {
        openDetails();
        const dialog = screen.getByRole("dialog");

        expect(dialog).toHaveAttribute("aria-labelledby", within(dialog).getByRole("heading", {name: "Project one"}).id);
    });

    it("Given_AnOpenDialog_When_Rendered_Then_FocusMovesToTheCloseButton", () => {
        openDetails();

        expect(screen.getByRole("button", {name: "Close details for Project one"})).toHaveFocus();
    });

    it("Given_AnOpenDialog_When_Rendered_Then_TheFullDescriptionIsShown", () => {
        openDetails();

        expect(within(screen.getByRole("dialog")).getByText("Full project description")).toBeInTheDocument();
    });

    it("Given_AnOpenDialog_When_Rendered_Then_AllStackPillsAreShown", () => {
        openDetails();

        expect(within(screen.getByRole("dialog")).getAllByRole("listitem")).toHaveLength(6);
    });

    it("Given_AnOpenDialog_When_Rendered_Then_TheCarouselUsesTheFullVariant", () => {
        openDetails();

        expect(within(screen.getByRole("dialog")).getByRole("region")).toHaveAttribute("data-variant", "full");
    });

    it("Given_AnOpenDialog_When_Rendered_Then_TheCaseStudyLinkIsShown", () => {
        openDetails();

        expect(within(screen.getByRole("dialog")).getByRole("link", {name: "Read case study for Project one"}))
            .toHaveAttribute("href", "/Projects/project-one");
    });

    it("Given_AnOpenDialog_When_Rendered_Then_BackgroundScrollIsLocked", () => {
        openDetails();

        expect(document.body.style.overflow).toBe("hidden");
    });

    it("Given_AnOpenDialog_When_Rendered_Then_TheBottomSheetShapeAppliesBelowSmallScreens", () => {
        openDetails();

        expect(screen.getByRole("dialog")).toHaveClass("rounded-t-2xl", "max-h-[90dvh]", "sm:rounded-xl");
    });

    it("Given_AnOpenDialog_When_EscapeIsPressed_Then_TheDialogCloses", () => {
        openDetails();
        fireEvent.keyDown(screen.getByRole("dialog"), {key: "Escape"});

        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("Given_AnOpenDialog_When_TheCloseButtonIsClicked_Then_TheDialogCloses", () => {
        openDetails();
        fireEvent.click(screen.getByRole("button", {name: "Close details for Project one"}));

        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("Given_AnOpenDialog_When_TheBackdropIsClicked_Then_TheDialogCloses", () => {
        openDetails();
        fireEvent.click(screen.getByTestId("project-details-backdrop"));

        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("Given_AnOpenDialog_When_ItCloses_Then_FocusReturnsToTheDetailsTrigger", () => {
        const trigger = openDetails();
        fireEvent.keyDown(screen.getByRole("dialog"), {key: "Escape"});

        expect(trigger).toHaveFocus();
    });

    it("Given_AnOpenDialog_When_ItCloses_Then_BackgroundScrollIsRestored", () => {
        openDetails();
        fireEvent.keyDown(screen.getByRole("dialog"), {key: "Escape"});

        expect(document.body.style.overflow).toBe("");
    });

    it("Given_FocusOnTheLastDialogControl_When_TabIsPressed_Then_FocusWrapsToTheCloseButton", () => {
        openDetails(project({images: slides}));
        const dialog = screen.getByRole("dialog");
        const links = within(dialog).getAllByRole("link");
        links[links.length - 1].focus();
        fireEvent.keyDown(dialog, {key: "Tab"});

        expect(screen.getByRole("button", {name: "Close details for Project one"})).toHaveFocus();
    });

    it("Given_FocusOnTheCloseButton_When_ShiftTabIsPressed_Then_FocusWrapsToTheLastControl", () => {
        openDetails();
        const dialog = screen.getByRole("dialog");
        const links = within(dialog).getAllByRole("link");
        fireEvent.keyDown(dialog, {key: "Tab", shiftKey: true});

        expect(links[links.length - 1]).toHaveFocus();
    });

    it("Given_ADialogCarousel_When_ArrowRightIsPressed_Then_TheDialogShowsTheNextImage", () => {
        render(
            <>
                <ProjectImageCarousel images={slides} label="Background"/>
                <ProjectTileInfo project={project({images: slides})}/>
            </>,
        );
        fireEvent.click(screen.getByRole("button", {name: "Details + for Project one"}));
        const dialogCarousel = within(screen.getByRole("dialog")).getByRole("region");
        fireEvent.keyDown(dialogCarousel, {key: "ArrowRight"});

        expect(shownAlt(dialogCarousel)).toBe("second");
    });

    it("Given_ADialogCarousel_When_ArrowRightIsPressed_Then_TheBackgroundCarouselStays", () => {
        render(
            <>
                <ProjectImageCarousel images={slides} label="Background"/>
                <ProjectTileInfo project={project({images: slides})}/>
            </>,
        );
        fireEvent.click(screen.getByRole("button", {name: "Details + for Project one"}));
        fireEvent.keyDown(within(screen.getByRole("dialog")).getByRole("region"), {key: "ArrowRight"});

        expect(shownAlt(screen.getByRole("region", {name: "Background images"}))).toBe("first");
    });

    it("Given_AnOpenDialog_When_AnUnrelatedKeyIsPressed_Then_TheDialogStaysOpen", () => {
        openDetails();
        fireEvent.keyDown(screen.getByRole("dialog"), {key: "a"});

        expect(screen.getByRole("dialog")).toBeInTheDocument();
    });
});
