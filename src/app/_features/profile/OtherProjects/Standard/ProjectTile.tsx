import React from "react";
import Image from "next/image";
import {IProjectInfo} from "@/app/_models/user";
import ProjectTileInfo from "./ProjectTileInfo";

interface IProjectTileProps {
    project: IProjectInfo;
}

export const ProjectTile: React.FC<IProjectTileProps> = ({project}) => {
    return (
        <article className="flex flex-col bg-surface border border-border/25 shadow-sm dark:shadow-none dark:ring-1 dark:ring-white/5 rounded-lg overflow-hidden w-full min-w-0">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-page">
                <Image
                    className="object-cover"
                    src={project.images[0].image}
                    alt={project.images[0].alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
            </div>
            <ProjectTileInfo project={project}/>
        </article>
    );
};

export default ProjectTile;
