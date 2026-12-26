import React from "react";
import {IProjectInfo} from "@/app/_models/user";
import ProjectImageCarousel from "@/app/_features/profile/FeaturedProject/Standard/ProjectImageCarousel";
import ProjectTileInfo from "./ProjectTileInfo";

interface IProjectTileProps {
    project: IProjectInfo;
}

/**
 * Compact project card. The card itself is not clickable; the carousel, "Details +", case-study link,
 * and external links are sibling controls. When this card is the odd last item in the two-column
 * grid (sm to lg), it spans both columns and lays out horizontally: carousel left, details right.
 */
export const ProjectTile: React.FC<IProjectTileProps> = ({project}) => {
    return (
        <article className="flex flex-col bg-surface border border-border/25 shadow-sm dark:shadow-none dark:ring-1 dark:ring-white/5 rounded-lg overflow-hidden w-full min-w-0 sm:last:odd:col-span-2 lg:last:odd:col-span-1 sm:max-lg:last:odd:flex-row sm:max-lg:last:odd:[&>div:first-child]:w-1/2 sm:max-lg:last:odd:[&>div:first-child]:shrink-0">
            <div className="w-full min-w-0">
                <ProjectImageCarousel images={project.images} label={project.title} variant="compact"/>
            </div>
            <ProjectTileInfo project={project}/>
        </article>
    );
};

export default ProjectTile;
