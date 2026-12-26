import React from "react";
import StyleGuideSection from "./StyleGuideSection";
import TokenLabel from "./TokenLabel";

export const PILLS = ["TypeScript", "React", "Next.js", "Tailwind CSS"];

interface ICardSpecimen {
    title: string;
    body: string;
}

export const CARDS: ICardSpecimen[] = [
    {title: "Project card", body: "A surface card with a soft border, used for project tiles and panels."},
    {title: "Soft border", body: "Borders use the border token at 25% opacity (border-border/25) for a lighter look."},
    {title: "Readable text", body: "Titles use the primary text color and descriptions use the muted color."},
];

export const PillsAndCards: React.FC = () => (
    <StyleGuideSection
        id="pills-cards"
        title="Pills and cards"
        description="Small labels for skills and technologies, and surface cards for grouped content."
    >
        <div className="flex flex-col gap-6">
            <div>
                <h3 className="mb-3 text-lg font-semibold text-primary">Pills</h3>
                <ul className="flex flex-wrap gap-2 text-sm">
                    {PILLS.map((pill) => (
                        <li
                            key={pill}
                            className="rounded-md border border-border/25 bg-surface px-2.5 py-1 text-primary"
                        >
                            {pill}
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <h3 className="mb-3 text-lg font-semibold text-primary">Cards</h3>
                <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {CARDS.map((card) => (
                        <li
                            key={card.title}
                            className="flex min-w-0 flex-col gap-2 rounded-lg border border-border/25 shadow-sm dark:shadow-none dark:ring-1 dark:ring-white/5 bg-surface p-4 sm:p-6"
                        >
                            <p className="text-lg font-semibold text-primary">{card.title}</p>
                            <p className="text-base leading-relaxed text-muted">{card.body}</p>
                        </li>
                    ))}
                </ul>
            </div>
            <p className="flex flex-wrap items-center gap-2 text-sm text-muted">
                <span>Border style:</span>
                <TokenLabel>border-border/25</TokenLabel>
            </p>
        </div>
    </StyleGuideSection>
);

export default PillsAndCards;
