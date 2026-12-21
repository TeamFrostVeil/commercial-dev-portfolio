import React from "react";
import type {Metadata} from "next";
import {notFound} from "next/navigation";
import MainContainer from "@/app/_components/common/MainContainer";
import ProjectCaseStudy from "@/app/_features/projects/ProjectCaseStudy";
import {siteConfig} from "@/site.config";
import {requireSection} from "@/app/_utilities/siteSections";
import {buildNotFoundMetadata, buildPageMetadata} from "@/app/_utilities/metadata";
import {
    getAdjacentProjects,
    getAllProjects,
    getProjectBySlug,
    getProjectSeo,
} from "@/app/_utilities/projects";

interface IProjectDetailPageProps {
    params: Promise<{slug: string}>;
}

export function generateStaticParams(): {slug: string}[] {
    return getAllProjects().map((project) => ({slug: project.slug}));
}

export async function generateMetadata({params}: IProjectDetailPageProps): Promise<Metadata> {
    if (!siteConfig.sections.projects) {
        return buildNotFoundMetadata();
    }

    const {slug} = await params;
    const project = getProjectBySlug(slug);
    if (!project) {
        return buildNotFoundMetadata();
    }

    return buildPageMetadata(getProjectSeo(project));
}

const ProjectDetailPage = async ({params}: IProjectDetailPageProps) => {
    requireSection("projects");

    const {slug} = await params;
    const project = getProjectBySlug(slug);
    if (!project) {
        notFound();
    }

    const {previous, next} = getAdjacentProjects(project.slug);

    return (
        <MainContainer>
            <ProjectCaseStudy project={project} previous={previous} next={next}/>
        </MainContainer>
    );
};

export default ProjectDetailPage;
