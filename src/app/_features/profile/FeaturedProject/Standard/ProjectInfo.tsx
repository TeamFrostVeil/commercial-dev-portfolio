import React from "react";
import Link from "next/link";
import {IProjectInfo} from "@/app/_models/user";
import {getProjectPath} from "@/app/_utilities/projects";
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
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 min-h-[52px]">
                <Link
                    href={getProjectPath(project.slug)}
                    aria-label={`Read case study for ${project.title}`}
                    className="inline-flex items-center min-h-[44px] text-sm font-medium text-primary underline underline-offset-4 hover:text-accent transition-colors rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                    Read case study →
                </Link>
                <ProjectInfoLinks urlList={project.urlList} projectTitle={project.title}/>
            </div>
        </div>
    );
};

export default ProjectInfo;
