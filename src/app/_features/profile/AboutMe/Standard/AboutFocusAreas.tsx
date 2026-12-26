import React from "react";
import type {IAboutFocusArea} from "@/app/_models/user";
import {siteConfig} from "@/site.config";
import {hasItems} from "../aboutContent";

interface IAboutFocusAreasProps {
    focusAreas?: IAboutFocusArea[];
}

const CARD_CLASS =
    "bg-surface border border-border/25 shadow-sm dark:shadow-none dark:ring-1 dark:ring-white/5 rounded-lg p-5";

const HEADING_ID = "about-focus-heading";

/** Band 3: optional "What I focus on" row. Renders nothing when there are no focus areas. */
export const AboutFocusAreas: React.FC<IAboutFocusAreasProps> = ({focusAreas}) => {
    if (!hasItems(focusAreas)) {
        return null;
    }

    return (
        <section aria-labelledby={HEADING_ID} className="w-full">
            <h2 id={HEADING_ID} className="text-lg sm:text-xl font-semibold text-primary mb-4">
                {siteConfig.copy.focusHeading}
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {focusAreas.map((area, idx) => (
                    <li key={`${area.title}-${idx}`} className={CARD_CLASS}>
                        <h3 className="text-base font-semibold text-primary">{area.title}</h3>
                        <p className="text-sm leading-relaxed text-muted mt-1.5">{area.description}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default AboutFocusAreas;
