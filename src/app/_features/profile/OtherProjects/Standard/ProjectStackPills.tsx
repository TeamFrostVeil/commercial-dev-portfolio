import React from "react";

interface IProjectStackPillsProps {
    toolList: string[];
    /** Maximum number of pills to show. Omit to show every tool. */
    limit?: number;
}

/** Non-italic technology pills for project cards and the Details dialog. */
export const ProjectStackPills: React.FC<IProjectStackPillsProps> = ({toolList, limit}) => {
    if (toolList.length === 0) return null;
    const visible = typeof limit === "number" ? toolList.slice(0, limit) : toolList;

    return (
        <ul aria-label="Technologies used" className="flex flex-wrap gap-1.5">
            {visible.map((tool) => (
                <li
                    key={tool}
                    className="rounded-full border border-border/25 bg-surface px-2.5 py-0.5 text-xs not-italic text-primary"
                >
                    {tool}
                </li>
            ))}
        </ul>
    );
};

export default ProjectStackPills;
