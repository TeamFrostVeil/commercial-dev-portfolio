import React from "react";
import ButtonGeneric from "@/app/_components/common/buttons/ButtonGeneric";
import {siteConfig} from "@/site.config";
import {getSectionPath, isSectionEnabled} from "@/app/_utilities/siteSections";

export const ActionButtonContainer: React.FC = () => {
    const projectsPath = getSectionPath("projects");
    const showProjects = isSectionEnabled("projects") && Boolean(projectsPath);

    return (
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 my-6">
            {showProjects && projectsPath && (
                <ButtonGeneric
                    text={siteConfig.copy.viewProjects}
                    url={projectsPath}
                    isPrimary={true}
                    download={false}
                />
            )}
            <ButtonGeneric
                text={siteConfig.copy.downloadResume}
                url={siteConfig.resume.path}
                isPrimary={!showProjects}
                download={siteConfig.resume.downloadName}
            />
        </div>
    );
};

export default ActionButtonContainer;
