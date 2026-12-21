import React from "react";
import StyleGuideSection from "./StyleGuideSection";
import ParagraphText from "@/app/_components/common/Standard/ParagraphText";
import SubHeaderGenericText from "@/app/_components/common/headers/SubHeaderGenericText";
import TokenLabel from "./TokenLabel";

interface ITypeSpecimen {
    name: string;
    classes: string;
    sampleClass: string;
    sample: string;
}

// Specimens are rendered as <p> elements so the page keeps exactly one <h1>.
export const TYPE_SPECIMENS: ITypeSpecimen[] = [
    {
        name: "Display heading",
        classes: "text-3xl sm:text-5xl font-bold tracking-tight",
        sampleClass: "text-3xl sm:text-5xl font-bold tracking-tight text-primary leading-tight",
        sample: "Build something great",
    },
    {
        name: "Heading 1",
        classes: "text-2xl sm:text-3xl font-semibold",
        sampleClass: "text-2xl sm:text-3xl font-semibold text-primary",
        sample: "Page heading",
    },
    {
        name: "Heading 2",
        classes: "text-xl sm:text-2xl font-semibold",
        sampleClass: "text-xl sm:text-2xl font-semibold text-primary",
        sample: "Section heading",
    },
    {
        name: "Heading 3",
        classes: "text-lg sm:text-xl font-semibold",
        sampleClass: "text-lg sm:text-xl font-semibold text-primary",
        sample: "Subsection heading",
    },
];

export const TypographyScale: React.FC = () => (
    <StyleGuideSection
        id="typography"
        title="Typography"
        description="The site uses Inter (--font-sans) for all text. Headings step down from the display size on the home page to subsection headings."
    >
        <ul className="flex flex-col divide-y divide-border/25 rounded-lg border border-border/25 bg-surface">
            {TYPE_SPECIMENS.map((specimen) => (
                <li key={specimen.name} className="flex min-w-0 flex-col gap-2 p-4 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
                        <span>{specimen.name}</span>
                        <TokenLabel>{specimen.classes}</TokenLabel>
                    </div>
                    <p className={`break-words ${specimen.sampleClass}`}>{specimen.sample}</p>
                </li>
            ))}
            <li className="flex min-w-0 flex-col gap-2 p-4 sm:p-6">
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
                    <span>Body</span>
                    <TokenLabel>text-base leading-relaxed text-primary</TokenLabel>
                </div>
                <ParagraphText text="Body text uses the primary text colour with relaxed line spacing, so longer paragraphs stay easy to read."/>
            </li>
            <li className="flex min-w-0 flex-col gap-2 p-4 sm:p-6">
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
                    <span>Muted</span>
                    <TokenLabel>text-base leading-relaxed text-muted</TokenLabel>
                </div>
                <p className="text-base leading-relaxed text-muted">
                    Muted text is for supporting details, captions, and descriptions.
                </p>
            </li>
            <li className="flex min-w-0 flex-col gap-2 p-4 sm:p-6">
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
                    <span>Sub-header component</span>
                    <TokenLabel>SubHeaderGenericText</TokenLabel>
                </div>
                <SubHeaderGenericText text="Rendered by the shared sub-header component"/>
            </li>
        </ul>
    </StyleGuideSection>
);

export default TypographyScale;
