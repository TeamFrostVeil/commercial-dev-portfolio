import React from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import Link from "next/link";
import {IProjectInfo} from "@/app/_models/user";
import {getProjectLinkLabel} from "@/app/_utilities/projectLinkLabel";
import {getProjectPath} from "@/app/_utilities/projects";

interface IProjectTileInfoProps {
    project: IProjectInfo;
}

export const ProjectTileInfo: React.FC<IProjectTileInfoProps> = ({project}) => {
    return (
        <div className="p-4 flex flex-col flex-1 gap-2 text-primary">
            <h2 className="text-lg sm:text-xl font-semibold text-primary">{project.title}</h2>
            <p className="text-base leading-relaxed text-muted flex-1">{project.description}</p>

            {/* The row keeps a consistent footer height even with no external links, so card footers line up across the grid. */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 min-h-[52px]">
                <Link
                    href={getProjectPath(project.slug)}
                    aria-label={`Read case study for ${project.title}`}
                    className="inline-flex items-center min-h-[44px] text-sm font-medium text-primary underline underline-offset-4 hover:text-accent transition-colors rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                    Read case study →
                </Link>
                {project.urlList.length > 0 && (
                    <ul className="flex flex-wrap items-center gap-2">
                        {project.urlList.map((url, index) => (
                            <li key={url.name}>
                                <Link
                                    href={url.url}
                                    aria-label={getProjectLinkLabel(project.title, url, index, project.urlList)}
                                    className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-md text-primary hover:bg-page transition-colors"
                                >
                                    <FontAwesomeIcon className="text-lg" icon={url.icon}/>
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default ProjectTileInfo;
