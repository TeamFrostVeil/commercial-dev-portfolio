"use client";

import React, {useState} from "react";
import Link from "next/link";
import {IProjectInfo} from "@/app/_models/user";
import {getProjectPath} from "@/app/_utilities/projects";
import {getProjectTeaser} from "@/app/_utilities/projectSummary";
import ProjectLabeledLinks from "./ProjectLabeledLinks";
import ProjectStackPills from "./ProjectStackPills";
import ProjectDetailsDialog from "./ProjectDetailsDialog";

interface IProjectTileInfoProps {
    project: IProjectInfo;
}

const CARD_PILL_LIMIT = 4;

/**
 * Compact card body: title, two-line teaser, up to four stack pills, and sibling actions
 * ("Details +", "Read case study →", labeled external links). Nothing wraps the card in a link or button.
 */
export const ProjectTileInfo: React.FC<IProjectTileInfoProps> = ({project}) => {
    const [detailsOpen, setDetailsOpen] = useState(false);

    return (
        <div className="p-4 flex flex-col flex-1 gap-2 text-primary min-w-0">
            <h2 className="text-lg sm:text-xl font-semibold text-primary">{project.title}</h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted line-clamp-2">{getProjectTeaser(project)}</p>
            <ProjectStackPills toolList={project.toolList} limit={CARD_PILL_LIMIT}/>

            {/* The row keeps a consistent footer height even with no external links, so card footers line up across the grid. */}
            <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-2 min-h-[52px]">
                <button
                    type="button"
                    onClick={() => setDetailsOpen(true)}
                    aria-haspopup="dialog"
                    aria-label={`Details + for ${project.title}`}
                    className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-md border border-border bg-transparent text-sm font-medium text-primary hover:bg-page transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                    Details +
                </button>
                <Link
                    href={getProjectPath(project.slug)}
                    aria-label={`Read case study for ${project.title}`}
                    className="inline-flex items-center min-h-[44px] text-sm font-medium text-primary underline underline-offset-4 hover:text-accent transition-colors rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                    Read case study →
                </Link>
                <ProjectLabeledLinks urlList={project.urlList} projectTitle={project.title}/>
            </div>

            {detailsOpen && <ProjectDetailsDialog project={project} onClose={() => setDetailsOpen(false)}/>}
        </div>
    );
};

export default ProjectTileInfo;
