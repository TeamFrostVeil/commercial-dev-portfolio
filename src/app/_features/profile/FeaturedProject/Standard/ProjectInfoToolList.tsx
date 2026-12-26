import React from "react";

interface IProjectInfoToolListProps {
    toolList: string[];
}

export const ProjectInfoToolList: React.FC<IProjectInfoToolListProps> = ({toolList}) => {
    return (
        <ul className="flex flex-wrap gap-2 pt-1">
            {toolList.map((tool) => (
                <li
                    key={tool}
                    className="inline-block px-2.5 py-1 text-sm text-primary bg-page border border-border/25 rounded-md"
                >
                    {tool}
                </li>
            ))}
        </ul>
    );
};

export default ProjectInfoToolList;
