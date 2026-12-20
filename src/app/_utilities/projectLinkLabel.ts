import {IUrl} from "@/app/_models/user";

const SOURCE_HOSTS = ["github", "gitlab", "bitbucket"];

const isSourceLink = (link: IUrl): boolean => {
    const haystack = `${link.name} ${link.url}`.toLowerCase();
    return SOURCE_HOSTS.some((host) => haystack.includes(host));
};

/**
 * Accessible name for a project's icon-only link, e.g. "View Speed Typing App source code on GitHub (2)".
 * When a project has more than one link of the same kind, the link's position is added so the names stay unique.
 */
export const getProjectLinkLabel = (
    projectTitle: string,
    link: IUrl,
    index: number,
    links: IUrl[],
): string => {
    const source = isSourceLink(link);
    const sameKind = links.filter((other) => isSourceLink(other) === source);
    const position = sameKind.indexOf(link) + 1;
    const suffix = sameKind.length > 1 ? ` (${position > 0 ? position : index + 1})` : "";

    return source
        ? `View ${projectTitle} source code on GitHub${suffix}`
        : `Open ${projectTitle} live demo${suffix}`;
};
