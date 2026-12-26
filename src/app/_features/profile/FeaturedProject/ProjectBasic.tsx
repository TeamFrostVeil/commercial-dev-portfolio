import React from "react";
import {IProjectInfo} from "@/app/_models/user";
import ProjectInfo from "./Standard/ProjectInfo";
import ProjectImageCarousel from "@/app/_features/profile/FeaturedProject/Standard/ProjectImageCarousel";

interface IProjectBasicProps {
    project: IProjectInfo;
}

export const ProjectBasic: React.FC<IProjectBasicProps> = ({project}) => {
    return (
        <article className="mt-6 mb-4 flex flex-col lg:flex-row gap-6 items-start bg-surface border border-border/25 shadow-sm dark:shadow-none dark:ring-1 dark:ring-white/5 rounded-lg p-4 sm:p-6 w-full min-w-0">
            <ProjectImageCarousel images={project.images}/>
            <ProjectInfo project={project}/>
        </article>
    );
};

export default ProjectBasic;
