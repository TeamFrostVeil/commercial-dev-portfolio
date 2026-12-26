import React from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {IUrl} from "@/app/_models/user";
import {getProjectLinkLabel} from "@/app/_utilities/projectLinkLabel";

interface IProjectLabeledLinksProps {
    urlList: IUrl[];
    projectTitle: string;
}

const SOURCE_HOSTS = ["github", "gitlab", "bitbucket"];

const isSourceLink = (link: IUrl): boolean => {
    const haystack = `${link.name} ${link.url}`.toLowerCase();
    return SOURCE_HOSTS.some((host) => haystack.includes(host));
};

const mentions = (link: IUrl, words: string[]): boolean => {
    const haystack = `${link.name} ${link.url}`.toLowerCase();
    return words.some((word) => haystack.includes(word));
};

/**
 * Short visible text for a project link: "Live" for demos, "Frontend"/"Backend" when the link says so,
 * and "Code" otherwise. When a project links two plain source repos, the first reads "Backend" and the
 * second "Frontend" only if one of them is marked as the frontend; otherwise both read "Code".
 */
export const getProjectLinkShortText = (link: IUrl, links: IUrl[]): string => {
    if (!isSourceLink(link)) return "Live";
    if (mentions(link, ["frontend", "_fe", "-fe"])) return "Frontend";
    if (mentions(link, ["backend", "_be", "-be"])) return "Backend";

    const sources = links.filter(isSourceLink);
    const hasFrontendSibling = sources.some((other) => other !== link && mentions(other, ["frontend", "_fe", "-fe"]));
    if (sources.length === 2 && hasFrontendSibling) return "Backend";
    return "Code";
};

/** Icon + short text external links ("Code", "Live", "Frontend", "Backend") with unique accessible names per project. */
export const ProjectLabeledLinks: React.FC<IProjectLabeledLinksProps> = ({urlList, projectTitle}) => {
    if (urlList.length === 0) return null;

    return (
        <ul className="flex flex-wrap items-center gap-2">
            {urlList.map((url, index) => (
                <li key={`${url.name}-${url.url}`}>
                    <a
                        href={url.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${getProjectLinkShortText(url, urlList)}: ${getProjectLinkLabel(projectTitle, url, index, urlList)} (opens in a new tab)`}
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-2 rounded-md text-xs font-medium text-primary hover:bg-page transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                    >
                        <FontAwesomeIcon className="text-base" icon={url.icon} aria-hidden="true"/>
                        <span>{getProjectLinkShortText(url, urlList)}</span>
                        <span className="sr-only">(opens in a new tab)</span>
                    </a>
                </li>
            ))}
        </ul>
    );
};

export default ProjectLabeledLinks;
