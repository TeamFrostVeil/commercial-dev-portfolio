import React from "react";
import Link from "next/link";
import type {IProjectInfo} from "@/app/_models/user";
import {getProjectPath} from "@/app/_utilities/projects";

interface IProjectAdjacentNavProps {
    previous: IProjectInfo | null;
    next: IProjectInfo | null;
}

const NAV_LINK_CLASS =
    "group flex min-h-[44px] flex-col rounded-lg border border-border/25 bg-surface px-4 py-3 transition-colors hover:border-border focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-page";

export const ProjectAdjacentNav: React.FC<IProjectAdjacentNavProps> = ({previous, next}) => {
    if (!previous && !next) {
        return null;
    }

    return (
        <nav
            aria-label="Project navigation"
            className="mt-12 grid grid-cols-1 gap-4 border-t border-border/25 pt-8 sm:grid-cols-2"
        >
            <div>
                {previous && (
                    <Link href={getProjectPath(previous.slug)} className={NAV_LINK_CLASS}>
                        <span className="text-sm text-muted">← Previous</span>
                        <span className="mt-1 text-base font-semibold text-primary group-hover:underline">
                            {previous.title}
                        </span>
                    </Link>
                )}
            </div>
            <div>
                {next && (
                    <Link
                        href={getProjectPath(next.slug)}
                        className={`${NAV_LINK_CLASS} sm:items-end sm:text-right`}
                    >
                        <span className="text-sm text-muted">Next project →</span>
                        <span className="mt-1 text-base font-semibold text-primary group-hover:underline">
                            {next.title}
                        </span>
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default ProjectAdjacentNav;
