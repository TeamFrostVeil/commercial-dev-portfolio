import React from "react";
import {IProjectInfo} from "@/app/_models/user";
import ProjectBasic from "./ProjectBasic";

interface IFeaturedProjectProps {
    projectWorks: IProjectInfo[];
}

export const FeaturedProject: React.FC<IFeaturedProjectProps> = ({projectWorks}) => {
    return (
        <div className="w-full flex flex-col gap-6">
            {projectWorks.map((project: IProjectInfo) => (
                <ProjectBasic key={project.id ?? project.title} project={project}/>
            ))}
        </div>
    );
};

export default FeaturedProject;
