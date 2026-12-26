import React from "react";
import {render, screen} from "@testing-library/react";
import AboutFocusAreas from "./AboutFocusAreas";
import type {IAboutFocusArea} from "@/app/_models/user";

const focusAreas: IAboutFocusArea[] = [
    {title: "Business automation", description: "Replacing manual steps with reliable software."},
    {title: "Full-stack delivery", description: "Shipping features from database to UI."},
    {title: "Quality & process", description: "Tests, reviews, and predictable delivery."},
];

const CARD_CLASSES = ["bg-surface", "border", "border-border/25", "shadow-sm", "dark:shadow-none", "dark:ring-1", "dark:ring-white/5", "rounded-lg"];

describe("AboutFocusAreas", () => {
    it("Given_UndefinedFocusAreas_When_Rendered_Then_NothingIsRendered", () => {
        const {container} = render(<AboutFocusAreas/>);

        expect(container).toBeEmptyDOMElement();
    });

    it("Given_EmptyFocusAreas_When_Rendered_Then_NothingIsRendered", () => {
        const {container} = render(<AboutFocusAreas focusAreas={[]}/>);

        expect(container).toBeEmptyDOMElement();
    });

    it("Given_FocusAreas_When_Rendered_Then_SectionHeadingIsShown", () => {
        render(<AboutFocusAreas focusAreas={focusAreas}/>);

        expect(screen.getByRole("heading", {name: "What I focus on", level: 2})).toBeInTheDocument();
    });

    it("Given_ThreeFocusAreas_When_Rendered_Then_ThreeCardsAreShown", () => {
        render(<AboutFocusAreas focusAreas={focusAreas}/>);

        expect(screen.getAllByRole("listitem")).toHaveLength(3);
    });

    it("Given_FocusAreas_When_Rendered_Then_EachTitleIsLevelThree", () => {
        render(<AboutFocusAreas focusAreas={focusAreas}/>);

        expect(screen.getAllByRole("heading", {level: 3}).map((h) => h.textContent)).toEqual([
            "Business automation",
            "Full-stack delivery",
            "Quality & process",
        ]);
    });

    it("Given_FocusAreas_When_Rendered_Then_DescriptionsAreShown", () => {
        render(<AboutFocusAreas focusAreas={focusAreas}/>);

        expect(screen.getByText("Tests, reviews, and predictable delivery.")).toHaveClass("text-sm", "text-muted");
    });

    it("Given_FocusAreas_When_Rendered_Then_GridIsThreeColumnsFromMediumScreens", () => {
        render(<AboutFocusAreas focusAreas={focusAreas}/>);

        expect(screen.getByRole("list")).toHaveClass("grid-cols-1", "md:grid-cols-3", "gap-4");
    });

    it.each(CARD_CLASSES)("Given_FocusAreas_When_Rendered_Then_EachCardHasClass_%s", (cardClass) => {
        render(<AboutFocusAreas focusAreas={focusAreas}/>);

        expect(screen.getAllByRole("listitem")[0]).toHaveClass(cardClass);
    });
});
