import React from "react";
import ButtonGeneric from "@/app/_components/common/buttons/ButtonGeneric";
import {siteConfig} from "@/site.config";
import {isSectionEnabled} from "@/app/_utilities/siteSections";

export const ActionButtonContainer: React.FC = ({}) => {
    const styles = {
        container: `my-6`
    }
    return (
        <div className={`${styles.container} `}>
            {isSectionEnabled("projects") && (
                <ButtonGeneric
                    text={siteConfig.copy.viewProjects}
                    url={"/Projects"}
                    isPrimary={true}
                    download={false}
                />
            )}
            <ButtonGeneric
                text={siteConfig.copy.downloadResume}
                url={siteConfig.resume.path}
                isPrimary={false}
                download={siteConfig.resume.downloadName}
            />
        </div>
    );
};

export default ActionButtonContainer;
