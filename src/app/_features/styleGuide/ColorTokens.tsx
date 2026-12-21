import React from "react";
import StyleGuideSection from "./StyleGuideSection";
import TokenLabel from "./TokenLabel";

interface IColorToken {
    /** CSS custom property in src/app/_styles/theme.css. */
    token: string;
    /** Tailwind utility backed by the token in tailwind.config.js. */
    utility: string;
    /** Swatch fill, using the utility so the colour always comes from theme.css. */
    swatchClass: string;
    usage: string;
}

export const COLOR_TOKENS: IColorToken[] = [
    {token: "--bg-page", utility: "bg-page", swatchClass: "bg-page", usage: "Page background"},
    {token: "--bg-surface", utility: "bg-surface", swatchClass: "bg-surface", usage: "Cards and raised surfaces"},
    {token: "--text-primary", utility: "text-primary", swatchClass: "bg-primary", usage: "Headings and body text"},
    {token: "--text-muted", utility: "text-muted", swatchClass: "bg-muted", usage: "Secondary text"},
    {token: "--border", utility: "border-border", swatchClass: "bg-border", usage: "Borders and dividers"},
    {token: "--accent", utility: "bg-accent", swatchClass: "bg-accent", usage: "Primary buttons and highlights"},
    {token: "--accent-hover", utility: "bg-accent-hover", swatchClass: "bg-accent-hover", usage: "Primary button hover"},
    {token: "--on-accent", utility: "text-on-accent", swatchClass: "bg-on-accent", usage: "Text on accent backgrounds"},
];

export const ColorTokens: React.FC = () => (
    <StyleGuideSection
        id="colors"
        title="Colours"
        description="Every colour comes from a CSS variable in src/app/_styles/theme.css, with separate light and dark values. Change a variable there and the swatches, and the whole site, update with it."
    >
        <ul className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
            {COLOR_TOKENS.map((color) => (
                <li
                    key={color.token}
                    className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-border/25 bg-surface"
                >
                    <div aria-hidden="true" className={`h-20 w-full border-b border-border/25 ${color.swatchClass}`}/>
                    <div className="flex flex-col items-start gap-1.5 p-4">
                        <TokenLabel>{color.token}</TokenLabel>
                        <TokenLabel>{color.utility}</TokenLabel>
                        <p className="text-sm text-muted">{color.usage}</p>
                    </div>
                </li>
            ))}
        </ul>
    </StyleGuideSection>
);

export default ColorTokens;
