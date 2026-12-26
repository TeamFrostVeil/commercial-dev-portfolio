import React from "react";
import Link from "next/link";
import type {IProjectInfo} from "@/app/_models/user";
import ProjectCaseStudyActions from "./ProjectCaseStudyActions";
import ProjectHeroMedia from "./ProjectHeroMedia";
import ProjectCaseStudyBody from "./ProjectCaseStudyBody";
import ProjectAdjacentNav from "./ProjectAdjacentNav";

interface IProjectCaseStudyProps {
    project: IProjectInfo;
    previous: IProjectInfo | null;
    next: IProjectInfo | null;
}

export const ProjectCaseStudy: React.FC<IProjectCaseStudyProps> = ({project, previous, next}) => {
    return (
        <article className="mx-auto flex w-full max-w-5xl flex-col py-6 sm:py-8">
            <Link
                href="/Projects"
                className="mb-4 inline-flex w-fit min-h-[44px] items-center text-sm font-medium text-muted hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-page rounded-md"
            >
                ← Back to Projects
            </Link>

            <h1 className="py-1 text-2xl sm:text-3xl font-semibold text-primary">{project.title}</h1>

            <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted">{project.description}</p>

            {project.toolList.length > 0 && (
                <ul aria-label="Technologies used" className="mt-5 flex flex-wrap gap-2">
                    {project.toolList.map((tool) => (
                        <li
                            key={tool}
                            className="rounded-full border border-border/25 bg-surface px-3 py-1 text-sm not-italic text-primary"
                        >
                            {tool}
                        </li>
                    ))}
                </ul>
            )}

            <ProjectCaseStudyActions project={project}/>

            <ProjectHeroMedia images={project.images} title={project.title}/>

            <ProjectCaseStudyBody caseStudy={project.caseStudy}/>

            <ProjectAdjacentNav previous={previous} next={next}/>
        </article>
    );
};

export default ProjectCaseStudy;
