import React from "react";
import StyleGuideSection from "./StyleGuideSection";
import TokenLabel from "./TokenLabel";

interface IRadiusToken {
    token: string;
    utility: string;
    radiusClass: string;
}

export const RADIUS_TOKENS: IRadiusToken[] = [
    {token: "--radius-sm", utility: "rounded-sm", radiusClass: "rounded-sm"},
    {token: "--radius-md", utility: "rounded-md", radiusClass: "rounded-md"},
    {token: "--radius-lg", utility: "rounded-lg", radiusClass: "rounded-lg"},
];

interface ISpacingStep {
    utility: string;
    barClass: string;
}

export const SPACING_STEPS: ISpacingStep[] = [
    {utility: "w-2 (0.5rem)", barClass: "w-2"},
    {utility: "w-4 (1rem)", barClass: "w-4"},
    {utility: "w-6 (1.5rem)", barClass: "w-6"},
    {utility: "w-8 (2rem)", barClass: "w-8"},
    {utility: "w-12 (3rem)", barClass: "w-12"},
    {utility: "w-16 (4rem)", barClass: "w-16"},
];

export const RadiiAndSpacing: React.FC = () => (
    <StyleGuideSection
        id="radii-spacing"
        title="Radii and spacing"
        description="Corner radii are theme tokens in theme.css. Spacing follows the Tailwind scale used across the layout."
    >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="min-w-0">
                <h3 className="mb-3 text-lg font-semibold text-primary">Radii</h3>
                <ul className="grid grid-cols-3 gap-3">
                    {RADIUS_TOKENS.map((radius) => (
                        <li key={radius.token} className="flex min-w-0 flex-col items-start gap-2">
                            <div
                                aria-hidden="true"
                                className={`h-16 w-full border border-border/25 bg-surface ${radius.radiusClass}`}
                            />
                            <TokenLabel>{radius.token}</TokenLabel>
                            <TokenLabel>{radius.utility}</TokenLabel>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="min-w-0">
                <h3 className="mb-3 text-lg font-semibold text-primary">Spacing</h3>
                <ul className="flex flex-col gap-2">
                    {SPACING_STEPS.map((step) => (
                        <li key={step.utility} className="flex min-w-0 items-center gap-3">
                            <span aria-hidden="true" className={`h-3 shrink-0 rounded-sm bg-accent ${step.barClass}`}/>
                            <TokenLabel>{step.utility}</TokenLabel>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </StyleGuideSection>
);

export default RadiiAndSpacing;
