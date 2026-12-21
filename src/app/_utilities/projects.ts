import {user} from "../../../data/user";
import type {IProjectCaseStudyLink, IProjectInfo, IUserData} from "@/app/_models/user";
import type {IPageSeo} from "@/app/_utilities/metadata";

const SOURCE_HOSTS = ["github", "gitlab", "bitbucket"];

const isSourceUrl = (name: string, url: string): boolean => {
    const haystack = `${name} ${url}`.toLowerCase();
    return SOURCE_HOSTS.some((host) => haystack.includes(host));
};

/** All portfolio projects in display order: featured projects followed by other projects. */
export const getAllProjects = (data: IUserData = user): IProjectInfo[] => [
    ...data.projects,
    ...data.subprojects,
];

/** Looks up a project by its URL slug. Returns undefined when no project matches. */
export const getProjectBySlug = (slug: string, data: IUserData = user): IProjectInfo | undefined =>
    getAllProjects(data).find((project) => project.slug === slug);

/** Returns the previous and next projects around a given slug for detail-page navigation. */
export const getAdjacentProjects = (
    slug: string,
    data: IUserData = user,
): {previous: IProjectInfo | null; next: IProjectInfo | null} => {
    const all = getAllProjects(data);
    const index = all.findIndex((project) => project.slug === slug);
    if (index === -1) {
        return {previous: null, next: null};
    }
    return {
        previous: index > 0 ? all[index - 1] : null,
        next: index < all.length - 1 ? all[index + 1] : null,
    };
};

/** Canonical route path for a project's case-study detail page. */
export const getProjectPath = (slug: string): string => `/Projects/${slug}`;

/** Metadata descriptor for a project's case-study detail page. */
export const getProjectSeo = (project: IProjectInfo): IPageSeo => ({
    title: project.title,
    description: project.description,
    path: getProjectPath(project.slug),
});

export interface IProjectActionLinks {
    liveUrl?: string;
    codeUrl?: string;
    extraLinks: IProjectCaseStudyLink[];
}

/**
 * Resolves labeled action buttons for a case-study page:
 * - liveUrl: caseStudy.liveUrl, or the first non-source link in urlList
 * - codeUrl: caseStudy.codeUrl, or the first source link in urlList
 * - extraLinks: any additional labeled links in caseStudy.links
 */
export const getProjectActionLinks = (project: IProjectInfo): IProjectActionLinks => {
    const liveUrl =
        project.caseStudy?.liveUrl?.trim() ||
        project.urlList.find((link) => !isSourceUrl(link.name, link.url))?.url;
    const codeUrl =
        project.caseStudy?.codeUrl?.trim() ||
        project.urlList.find((link) => isSourceUrl(link.name, link.url))?.url;
    const extraLinks = (project.caseStudy?.links ?? []).filter(
        (link) => link.label.trim().length > 0 && link.url.trim().length > 0,
    );

    return {
        ...(liveUrl ? {liveUrl} : {}),
        ...(codeUrl ? {codeUrl} : {}),
        extraLinks,
    };
};
