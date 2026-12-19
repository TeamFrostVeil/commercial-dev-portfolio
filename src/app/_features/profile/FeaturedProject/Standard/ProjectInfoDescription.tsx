import React from "react";

interface IProjectInfoDescriptionProps {
    description: string;
}

export const ProjectInfoDescription: React.FC<IProjectInfoDescriptionProps> = ({description}) => {
    return <p className="text-base leading-relaxed text-primary text-left">{description}</p>;
};

export default ProjectInfoDescription;
