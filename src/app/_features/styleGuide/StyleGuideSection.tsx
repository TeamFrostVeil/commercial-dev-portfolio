import React from "react";

interface IStyleGuideSectionProps {
    id: string;
    title: string;
    description: string;
    children: React.ReactNode;
}

/** One block of the style guide: an h2 heading, a short muted description, and the specimens. */
export const StyleGuideSection: React.FC<IStyleGuideSectionProps> = ({id, title, description, children}) => {
    const headingId = `${id}-heading`;

    return (
        <section id={id} aria-labelledby={headingId} className="w-full border-t border-border/25 py-10 sm:py-14">
            <h2 id={headingId} className="text-xl sm:text-2xl font-semibold text-primary">
                {title}
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">{description}</p>
            <div className="mt-6 sm:mt-8">{children}</div>
        </section>
    );
};

export default StyleGuideSection;
