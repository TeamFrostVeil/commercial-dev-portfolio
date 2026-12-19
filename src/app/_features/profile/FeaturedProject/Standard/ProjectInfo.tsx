import React from "react";
import {IProjectInfo} from "@/app/_models/user";
import ProjectInfoHeader from "./ProjectInfoHeader";
import ProjectInfoToolList from "./ProjectInfoToolList";
import ProjectInfoLinks from "./ProjectInfoLinks";
import ProjectInfoDescription from "./ProjectInfoDescription";

interface IProjectInfoProps {
    project: IProjectInfo;
}

export const ProjectInfo: React.FC<IProjectInfoProps> = ({project}) => {
    return (
        <div className="flex-1 min-w-0 flex flex-col gap-3 w-full">
            <ProjectInfoHeader title={project.title}/>
            <ProjectInfoDescription description={project.description}/>
            <ProjectInfoToolList toolList={project.toolList}/>
            <ProjectInfoLinks urlList={project.urlList} projectTitle={project.title}/>
        </div>
    );
};

export default ProjectInfo;
