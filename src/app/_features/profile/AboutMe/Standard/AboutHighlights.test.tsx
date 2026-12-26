import React from "react";
import {render, screen} from "@testing-library/react";
import AboutHighlights from "./AboutHighlights";
import type {IAboutHighlight} from "@/app/_models/user";

const highlights: IAboutHighlight[] = [
    {value: "10+", label: "Years of experience"},
    {value: "25", label: "Projects delivered"},
    {value: "PMP", label: "Certified"},
    {value: "4", label: "Industries served"},
];

const CARD_CLASSES = ["bg-surface", "border", "border-border/25", "shadow-sm", "dark:shadow-none", "dark:ring-1", "dark:ring-white/5", "rounded-lg"];

describe("AboutHighlights", () => {
    it("Given_UndefinedHighlights_When_Rendered_Then_NothingIsRendered", () => {
        const {container} = render(<AboutHighlights/>);

        expect(container).toBeEmptyDOMElement();
    });

    it("Given_EmptyHighlights_When_Rendered_Then_NothingIsRendered", () => {
        const {container} = render(<AboutHighlights highlights={[]}/>);

        expect(container).toBeEmptyDOMElement();
    });

    it("Given_FourHighlights_When_Rendered_Then_FourCardsAreShown", () => {
        render(<AboutHighlights highlights={highlights}/>);

        expect(screen.getAllByRole("listitem")).toHaveLength(4);
    });

    it("Given_FourHighlights_When_Rendered_Then_ValuesAndLabelsKeepTheirOrder", () => {
        render(<AboutHighlights highlights={highlights}/>);

        expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual([
            "10+Years of experience",
            "25Projects delivered",
            "PMPCertified",
            "4Industries served",
        ]);
    });

    it("Given_FourHighlights_When_Rendered_Then_GridIsTwoColumnsUntilLargeScreens", () => {
        render(<AboutHighlights highlights={highlights}/>);

        expect(screen.getByRole("list")).toHaveClass("grid-cols-2", "lg:grid-cols-4", "gap-4");
    });

    it.each(CARD_CLASSES)("Given_Highlights_When_Rendered_Then_EachCardHasClass_%s", (cardClass) => {
        render(<AboutHighlights highlights={highlights}/>);

        expect(screen.getAllByRole("listitem")[0]).toHaveClass(cardClass);
    });

    it("Given_Highlights_When_Rendered_Then_ValueUsesTabularNumerals", () => {
        render(<AboutHighlights highlights={highlights}/>);

        expect(screen.getByText("10+")).toHaveClass("tabular-nums", "font-semibold", "text-primary");
    });

    it("Given_Highlights_When_Rendered_Then_LabelIsMuted", () => {
        render(<AboutHighlights highlights={highlights}/>);

        expect(screen.getByText("Certified")).toHaveClass("text-muted");
    });
});
