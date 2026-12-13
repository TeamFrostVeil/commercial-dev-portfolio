import React from "react";
import Image from "next/image";
import {IAboutMe} from "@/app/_models/user";
import SummaryBio from "./Standard/SummaryBio";
import Skills from "./Standard/Skills";
import ButtonGeneric from "@/app/_components/common/buttons/ButtonGeneric";
import {siteConfig} from "@/site.config";
import {getSectionPath, isSectionEnabled} from "@/app/_utilities/siteSections";

interface IAboutMeStandardViewProps {
    aboutMe: IAboutMe;
}

export const AboutMeStandardView: React.FC<IAboutMeStandardViewProps> = ({
                                                                             aboutMe,
                                                                         }) => {
    const contactPath = getSectionPath("contact");
    const styles = {
        bioContainer: `hidden sm:flex justify-start w-full`,
        summaryContainer: `w-full`,
        innerContainer: `flex items-center flex-col justify-center w-full`,
        skillsContainer: `w-full pb-1`,
        buttonContainer: `flex items-center justify-left w-full`,
        imageContainer: `p-2 w-2/3 m-0`,
        bioImage: `rounded-md `,
    };

    return (
        <div className={styles.bioContainer}>
            <div className={styles.innerContainer}>
                <div className={styles.imageContainer}>
                    <Image
                        className={styles.bioImage}
                        src={aboutMe.profileImage}
                        alt="profileImage"
                    />
                </div>
                <div className={styles.skillsContainer}>
                    <Skills title={siteConfig.copy.languages} skills={aboutMe.languages}/>
                    <Skills title={siteConfig.copy.tools} skills={aboutMe.tools}/>
                </div>
                <div className={styles.buttonContainer}>
                    <ButtonGeneric
                        text={siteConfig.copy.downloadResume}
                        url={siteConfig.resume.path}
                        isPrimary={true}
                        download={siteConfig.resume.downloadName}
                    />

                    {isSectionEnabled("contact") && contactPath && (
                        <ButtonGeneric
                            text={siteConfig.copy.contactButton}
                            url={contactPath}
                            isPrimary={false}
                            download={false}
                        />
                    )}
                </div>
            </div>
            <div className={styles.summaryContainer}>
                <SummaryBio elevator={aboutMe.elevator}/>

            </div>

        </div>
    );
};

export default AboutMeStandardView;
