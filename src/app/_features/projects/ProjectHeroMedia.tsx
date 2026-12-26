import React from "react";
import type {IImageData} from "@/app/_models/user";
import ProjectImageCarousel from "@/app/_features/profile/FeaturedProject/Standard/ProjectImageCarousel";

interface IProjectHeroMediaProps {
    images: IImageData[];
    /** Project title, used for the carousel's unique accessible name. */
    title?: string;
}

/**
 * 16:10 hero media container for a project case-study page.
 * Delegates to the shared `ProjectImageCarousel` (`full` variant), so keyboard navigation is focus-scoped
 * instead of listening on `window`. With no images it renders nothing.
 */
export const ProjectHeroMedia: React.FC<IProjectHeroMediaProps> = ({images, title}) => {
    if (images.length === 0) return null;

    return (
        <div className="mt-8 w-full min-w-0 rounded-lg border border-border/25 bg-surface p-1">
            <ProjectImageCarousel images={images} label={title} variant="full"/>
        </div>
    );
};

export default ProjectHeroMedia;
