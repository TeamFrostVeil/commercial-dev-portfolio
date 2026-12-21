import React from "react";
import type {IProjectInfo} from "@/app/_models/user";
import {getProjectActionLinks} from "@/app/_utilities/projects";
import {getButtonClassName} from "@/app/_components/common/buttons/ButtonGeneric";

interface IProjectCaseStudyActionsProps {
    project: IProjectInfo;
}

export const ProjectCaseStudyActions: React.FC<IProjectCaseStudyActionsProps> = ({project}) => {
    const {liveUrl, codeUrl, extraLinks} = getProjectActionLinks(project);

    if (!liveUrl && !codeUrl && extraLinks.length === 0) {
        return null;
    }

    return (
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {liveUrl && (
                <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={getButtonClassName(true)}
                >
                    Live Demo ↗
                </a>
            )}
            {codeUrl && (
                <a
                    href={codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={getButtonClassName(false)}
                >
                    View Code ↗
                </a>
            )}
            {extraLinks.map((link) => (
                <a
                    key={`${link.label}-${link.url}`}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={getButtonClassName(false)}
                >
                    {link.label} ↗
                </a>
            ))}
        </div>
    );
};

export default ProjectCaseStudyActions;
