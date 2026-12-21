import React from "react";
import {render, screen} from "@testing-library/react";
import StyleGuide from "./StyleGuide";
import ColorTokens, {COLOR_TOKENS} from "./ColorTokens";
import TypographyScale, {TYPE_SPECIMENS} from "./TypographyScale";
import ButtonShowcase from "./ButtonShowcase";
import PillsAndCards, {CARDS, PILLS} from "./PillsAndCards";
import FormInputsShowcase from "./FormInputsShowcase";
import RadiiAndSpacing, {RADIUS_TOKENS, SPACING_STEPS} from "./RadiiAndSpacing";
import StyleGuideSection from "./StyleGuideSection";
import TokenLabel from "./TokenLabel";
import {BUTTON_PRIMARY_CLASS, BUTTON_SECONDARY_CLASS} from "@/app/_components/common/buttons/ButtonGeneric";

describe("StyleGuide", () => {
    it("Given_TheStyleGuide_When_Rendered_Then_ExactlyOneH1IsRendered", () => {
        const {container} = render(<StyleGuide/>);

        expect(container.querySelectorAll("h1")).toHaveLength(1);
    });

    it.each(["Colours", "Typography", "Buttons", "Pills and cards", "Form inputs", "Radii and spacing"])(
        "Given_TheStyleGuide_When_Rendered_Then_The%sSectionHeadingIsShown",
        (heading) => {
            render(<StyleGuide/>);

            expect(screen.getByRole("heading", {level: 2, name: heading})).toBeInTheDocument();
        },
    );

    it("Given_TheStyleGuide_When_Rendered_Then_NoHexColourIsHardcoded", () => {
        const {container} = render(<StyleGuide/>);

        expect(container.innerHTML).not.toMatch(/#[0-9a-f]{3,8}\b/i);
    });
});

describe("StyleGuideSection", () => {
    it("Given_ATitle_When_Rendered_Then_TheSectionIsLabelledByItsHeading", () => {
        render(
            <StyleGuideSection id="demo" title="Demo" description="Demo description">
                <p>content</p>
            </StyleGuideSection>,
        );

        expect(screen.getByRole("region", {name: "Demo"})).toBeInTheDocument();
    });

    it("Given_Children_When_Rendered_Then_TheChildrenAreShown", () => {
        render(
            <StyleGuideSection id="demo" title="Demo" description="Demo description">
                <p>content</p>
            </StyleGuideSection>,
        );

        expect(screen.getByText("content")).toBeInTheDocument();
    });
});

describe("TokenLabel", () => {
    it("Given_ATokenName_When_Rendered_Then_ItIsShownInACodeElement", () => {
        render(<TokenLabel>--bg-page</TokenLabel>);

        expect(screen.getByText("--bg-page").tagName).toBe("CODE");
    });
});

describe("ColorTokens", () => {
    it.each(COLOR_TOKENS.map((color) => color.token))(
        "Given_TheColourTokens_When_Rendered_Then_%sIsListed",
        (token) => {
            render(<ColorTokens/>);

            expect(screen.getByText(token)).toBeInTheDocument();
        },
    );

    it("Given_TheColourTokens_When_Rendered_Then_EachSwatchUsesItsUtilityClass", () => {
        const {container} = render(<ColorTokens/>);
        const swatches = Array.from(container.querySelectorAll("li > div[aria-hidden='true']"));

        expect(swatches.map((swatch) => COLOR_TOKENS.some((color) => swatch.classList.contains(color.swatchClass))))
            .toEqual(COLOR_TOKENS.map(() => true));
    });
});

describe("TypographyScale", () => {
    it("Given_TheTypographyScale_When_Rendered_Then_NoHeadingSpecimenIsAnH1", () => {
        const {container} = render(<TypographyScale/>);

        expect(container.querySelectorAll("h1")).toHaveLength(0);
    });

    it.each(TYPE_SPECIMENS.map((specimen) => specimen.sample))(
        "Given_TheTypographyScale_When_Rendered_Then_TheSpecimen%sIsShownAsAParagraph",
        (sample) => {
            render(<TypographyScale/>);

            expect(screen.getByText(sample).tagName).toBe("P");
        },
    );

    it("Given_TheTypographyScale_When_Rendered_Then_MutedTextUsesTheMutedColour", () => {
        render(<TypographyScale/>);

        expect(screen.getByText(/Muted text is for supporting details/)).toHaveClass("text-muted");
    });
});

describe("ButtonShowcase", () => {
    it("Given_TheButtonShowcase_When_Rendered_Then_ThePrimaryButtonUsesThePrimaryButtonClasses", () => {
        render(<ButtonShowcase/>);

        expect(screen.getByRole("button", {name: "Primary"})).toHaveClass(...BUTTON_PRIMARY_CLASS.split(" "));
    });

    it("Given_TheButtonShowcase_When_Rendered_Then_TheSecondaryButtonUsesTheSecondaryButtonClasses", () => {
        render(<ButtonShowcase/>);

        expect(screen.getByRole("button", {name: "Secondary"})).toHaveClass(...BUTTON_SECONDARY_CLASS.split(" "));
    });

    it("Given_TheButtonShowcase_When_Rendered_Then_TheFocusRingSpecimenShowsTheRing", () => {
        render(<ButtonShowcase/>);

        expect(screen.getByRole("button", {name: "Focus ring"})).toHaveClass("ring-2", "ring-primary");
    });

    it("Given_TheButtonShowcase_When_Rendered_Then_EverySpecimenIsANonSubmittingButton", () => {
        render(<ButtonShowcase/>);

        expect(screen.getAllByRole("button").map((button) => button.getAttribute("type"))).toEqual([
            "button",
            "button",
            "button",
        ]);
    });
});

describe("PillsAndCards", () => {
    it("Given_ThePills_When_Rendered_Then_EveryPillUsesTheSoftBorder", () => {
        render(<PillsAndCards/>);

        expect(PILLS.map((pill) => screen.getByText(pill).classList.contains("border-border/25")))
            .toEqual(PILLS.map(() => true));
    });

    it("Given_TheCards_When_Rendered_Then_EveryCardUsesTheSoftBorder", () => {
        render(<PillsAndCards/>);

        expect(CARDS.map((card) => screen.getByText(card.title).closest("li")?.classList.contains("border-border/25")))
            .toEqual(CARDS.map(() => true));
    });
});

describe("FormInputsShowcase", () => {
    it.each(["Name (default)", "Email (error)", "Message (placeholder)"])(
        "Given_TheFormInputs_When_Rendered_Then_The%sFieldHasALabel",
        (label) => {
            render(<FormInputsShowcase/>);

            expect(screen.getByLabelText(label)).toBeInTheDocument();
        },
    );

    it("Given_TheErrorField_When_Rendered_Then_ItIsMarkedInvalid", () => {
        render(<FormInputsShowcase/>);

        expect(screen.getByLabelText("Email (error)")).toHaveAttribute("aria-invalid", "true");
    });

    it("Given_TheErrorField_When_Rendered_Then_ItIsDescribedByItsErrorMessage", () => {
        render(<FormInputsShowcase/>);
        const describedBy = screen.getByLabelText("Email (error)").getAttribute("aria-describedby") ?? "";

        expect(document.getElementById(describedBy)).toHaveTextContent("Enter a valid email address.");
    });

    it("Given_TheDefaultField_When_Rendered_Then_ItIsNotMarkedInvalid", () => {
        render(<FormInputsShowcase/>);

        expect(screen.getByLabelText("Name (default)")).not.toHaveAttribute("aria-invalid");
    });

    it("Given_TheDefaultField_When_Rendered_Then_ItIsDescribedByItsHelpText", () => {
        render(<FormInputsShowcase/>);
        const describedBy = screen.getByLabelText("Name (default)").getAttribute("aria-describedby") ?? "";

        expect(document.getElementById(describedBy)).toHaveTextContent("Default state with a normal border.");
    });
});

describe("RadiiAndSpacing", () => {
    it.each(RADIUS_TOKENS.map((radius) => radius.token))(
        "Given_TheRadii_When_Rendered_Then_%sIsListed",
        (token) => {
            render(<RadiiAndSpacing/>);

            expect(screen.getByText(token)).toBeInTheDocument();
        },
    );

    it("Given_TheSpacingScale_When_Rendered_Then_EverySpacingStepIsListed", () => {
        render(<RadiiAndSpacing/>);

        expect(SPACING_STEPS.every((step) => screen.queryByText(step.utility) !== null)).toBe(true);
    });
});
