import React from "react";
import ColorTokens from "./ColorTokens";
import TypographyScale from "./TypographyScale";
import ButtonShowcase from "./ButtonShowcase";
import PillsAndCards from "./PillsAndCards";
import FormInputsShowcase from "./FormInputsShowcase";
import RadiiAndSpacing from "./RadiiAndSpacing";

/** Demo page content: the theme tokens and reusable UI components, in light and dark mode. */
export const StyleGuide: React.FC = () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col py-6 sm:py-8">
        {/* Rendered directly (not via PageHeader, whose ThreeQuarterView adds side padding) so the h1 lines up with the copy below. */}
        <h1 className="py-1 text-primary text-2xl sm:text-3xl font-semibold">Style Guide</h1>
        <p className="mb-8 max-w-2xl text-base leading-relaxed text-muted sm:mb-10">
            A live overview of the theme tokens and reusable UI components in this template. Edit
            src/app/_styles/theme.css to restyle the site, and set sections.styleGuide to false in
            src/site.config.ts to hide this page.
        </p>
        <ColorTokens/>
        <TypographyScale/>
        <ButtonShowcase/>
        <PillsAndCards/>
        <FormInputsShowcase/>
        <RadiiAndSpacing/>
    </div>
);

export default StyleGuide;
