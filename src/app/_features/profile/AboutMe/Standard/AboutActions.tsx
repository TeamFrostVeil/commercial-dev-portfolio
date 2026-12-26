import React from "react";
import Link from "next/link";
import ButtonGeneric from "@/app/_components/common/buttons/ButtonGeneric";
import {siteConfig} from "@/site.config";
import {getSectionPath, isSectionEnabled} from "@/app/_utilities/siteSections";

const EXPERIENCE_LINK_CLASS =
    "text-sm font-medium text-muted hover:text-primary underline underline-offset-4 min-h-[44px] inline-flex items-center sm:ml-auto";

/** Band 5: full-width action row with one primary CTA (Download Resume). */
export const AboutActions: React.FC = () => {
    const contactPath = getSectionPath("contact");
    const experiencePath = getSectionPath("experience");
    const showContact = isSectionEnabled("contact") && Boolean(contactPath);
    const showExperience = isSectionEnabled("experience") && Boolean(experiencePath);

    return (
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-4 border-t border-border/25 w-full">
            <ButtonGeneric
                text={siteConfig.copy.downloadResume}
                url={siteConfig.resume.path}
                isPrimary={true}
                download={siteConfig.resume.downloadName}
            />
            {showContact && contactPath && (
                <ButtonGeneric
                    text={siteConfig.copy.contactButton}
                    url={contactPath}
                    isPrimary={false}
                    download={false}
                />
            )}
            {showExperience && experiencePath && (
                <Link href={experiencePath} className={EXPERIENCE_LINK_CLASS}>
                    {siteConfig.copy.seeExperience} <span aria-hidden="true">→</span>
                </Link>
            )}
        </div>
    );
};

export default AboutActions;
