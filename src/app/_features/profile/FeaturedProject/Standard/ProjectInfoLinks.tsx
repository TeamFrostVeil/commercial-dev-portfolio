import React from "react";
import Link from "next/link";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {IUrl} from "@/app/_models/user";
import {getProjectLinkLabel} from "@/app/_utilities/projectLinkLabel";

interface IProjectInfoLinksProps {
    urlList: IUrl[];
    projectTitle: string;
}

export const ProjectInfoLinks: React.FC<IProjectInfoLinksProps> = ({urlList, projectTitle}) => {
    return (
        <ul className="flex flex-wrap items-center gap-2 pt-2 text-primary">
            {urlList.map((url, index) => (
                <li key={url.name}>
                    <Link
                        href={url.url}
                        aria-label={getProjectLinkLabel(projectTitle, url, index, urlList)}
                        className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-md text-primary hover:bg-page transition-colors"
                    >
                        <FontAwesomeIcon className="text-xl" icon={url.icon}/>
                    </Link>
                </li>
            ))}
        </ul>
    );
};

export default ProjectInfoLinks;
