import React from "react";
import Image from "next/image";
import {IAboutMe} from "@/app/_models/user";
import ContentContainer from "@/app/_components/common/ContentContainer";
import SummaryBio from "./AboutMe/Standard/SummaryBio";
import Skills from "./AboutMe/Standard/Skills";
import ButtonGeneric from "@/app/_components/common/buttons/ButtonGeneric";
import {siteConfig} from "@/site.config";
import {user} from "../../../../data/user";
import {getSectionPath, isSectionEnabled} from "@/app/_utilities/siteSections";

interface IAboutMeProps {
    aboutMe: IAboutMe;
}

export const AboutMe: React.FC<IAboutMeProps> = ({aboutMe}) => {
    const contactPath = getSectionPath("contact");

    return (
        <ContentContainer id={"AboutMeSection"} title={"About"} subTitle={"What brought us here"}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start w-full">
                <div className="md:col-span-5 flex flex-col gap-6 w-full min-w-0">
                    <div className="w-full max-w-xs mx-auto md:mx-0">
                        <Image
                            className="rounded-lg w-full h-auto object-cover"
                            src={aboutMe.profileImage}
                            alt={`Portrait of ${user.profile.name}`}
                            sizes="(max-width: 768px) 80vw, 320px"
                        />
                    </div>
                    <div className="w-full flex flex-col gap-4">
                        <Skills title={siteConfig.copy.languages} skills={aboutMe.languages}/>
                        <Skills title={siteConfig.copy.tools} skills={aboutMe.tools}/>
                    </div>
                    <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full">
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
                <div className="md:col-span-7 w-full min-w-0">
                    <SummaryBio elevator={aboutMe.elevator}/>
                </div>
            </div>
        </ContentContainer>
    );
};

export default AboutMe;
