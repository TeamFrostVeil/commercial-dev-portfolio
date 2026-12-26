import React from "react";
import type {IAboutHighlight} from "@/app/_models/user";
import {hasItems} from "../aboutContent";

interface IAboutHighlightsProps {
    highlights?: IAboutHighlight[];
}

const CARD_CLASS =
    "bg-surface border border-border/25 shadow-sm dark:shadow-none dark:ring-1 dark:ring-white/5 rounded-lg p-4";

/** Band 2: optional highlights strip. Renders nothing when there are no highlights. */
export const AboutHighlights: React.FC<IAboutHighlightsProps> = ({highlights}) => {
    if (!hasItems(highlights)) {
        return null;
    }

    return (
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full">
            {highlights.map((highlight, idx) => (
                <li key={`${highlight.label}-${idx}`} className={CARD_CLASS}>
                    <p className="text-2xl sm:text-3xl font-semibold tabular-nums text-primary">{highlight.value}</p>
                    <p className="text-xs sm:text-sm text-muted mt-1">{highlight.label}</p>
                </li>
            ))}
        </ul>
    );
};

export default AboutHighlights;
