import React from "react";

interface IProjectInfoHeaderProps {
    title: string;
}

export const ProjectInfoHeader: React.FC<IProjectInfoHeaderProps> = ({title}) => {
    return (
        <div className="w-full text-left">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Featured</p>
            <h2 className="text-xl sm:text-2xl font-semibold text-primary text-left">{title}</h2>
        </div>
    );
};

export default ProjectInfoHeader;
