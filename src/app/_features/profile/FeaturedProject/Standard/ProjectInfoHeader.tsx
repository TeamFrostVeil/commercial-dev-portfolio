import React from "react";

interface IProjectInfoHeaderProps {
    title: string;
}

export const ProjectInfoHeader: React.FC<IProjectInfoHeaderProps> = ({title}) => {
    return (
        <div className="w-full rounded-md bg-accent px-4 py-2">
            <h2 className="text-lg sm:text-xl font-semibold text-on-accent text-left">{title}</h2>
        </div>
    );
};

export default ProjectInfoHeader;
