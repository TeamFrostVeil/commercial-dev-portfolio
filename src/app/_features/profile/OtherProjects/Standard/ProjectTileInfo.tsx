import React from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import Link from "next/link";
import {IProjectInfo} from "@/app/_models/user";

interface IProjectTileInfoProps {
    project: IProjectInfo;
}

export const ProjectTileInfo: React.FC<IProjectTileInfoProps> = ({project}) => {
    return (
        <div className="p-4 flex flex-col flex-1 gap-2 text-primary">
            <h3 className="text-lg sm:text-xl font-semibold text-primary">{project.title}</h3>
            <p className="text-base leading-relaxed text-muted flex-1">{project.description}</p>

            <ul className="flex flex-wrap items-center gap-2 pt-2">
                {project.urlList.map((url) => (
                    <li key={url.name}>
                        <Link
                            href={url.url}
                            aria-label={url.name}
                            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-md text-primary hover:bg-page transition-colors"
                        >
                            <FontAwesomeIcon className="text-lg" icon={url.icon}/>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ProjectTileInfo;
