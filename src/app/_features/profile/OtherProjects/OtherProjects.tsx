import React from "react";
import {IProjectInfo} from "@/app/_models/user";
import ProjectTile from "./Standard/ProjectTile";

interface IOtherProjectsProps {
    projectWorks: IProjectInfo[];
}

export const OtherProjects: React.FC<IOtherProjectsProps> = ({projectWorks}) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 w-full">
            {projectWorks.map((project) => (
                <ProjectTile key={project["id"]} project={project}/>
            ))}
        </div>
    );
};

export default OtherProjects;
