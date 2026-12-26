import React from "react";
import Image from "next/image";
import {IAboutMe} from "@/app/_models/user";
import ContentContainer from "@/app/_components/common/ContentContainer";
import SummaryBio from "./AboutMe/Standard/SummaryBio";
import AboutHighlights from "./AboutMe/Standard/AboutHighlights";
import AboutFocusAreas from "./AboutMe/Standard/AboutFocusAreas";
import AboutSkills from "./AboutMe/Standard/AboutSkills";
import AboutActions from "./AboutMe/Standard/AboutActions";
import {resolveAboutSubtitle} from "./AboutMe/aboutContent";
import {siteConfig} from "@/site.config";
import {user} from "../../../../data/user";

interface IAboutMeProps {
    aboutMe: IAboutMe;
}

/**
 * About page in five vertical bands, in DOM order:
 * portrait + lead/bio, optional highlights, optional focus areas, grouped skills, actions.
 * Optional bands render nothing when their data is missing or empty.
 */
export const AboutMe: React.FC<IAboutMeProps> = ({aboutMe}) => {
    const subTitle = resolveAboutSubtitle(aboutMe.positioning, siteConfig.copy.aboutSubtitle);

    return (
        <ContentContainer id={"AboutMeSection"} title={"About"} subTitle={subTitle}>
            <div className="flex flex-col gap-10 w-full">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start w-full">
                    <div className="md:col-span-4 w-full max-w-xs mx-auto md:mx-0">
                        <div className="relative aspect-[4/5] w-full rounded-lg overflow-hidden">
                            <Image
                                className="object-cover object-top"
                                src={aboutMe.profileImage}
                                alt={`Portrait of ${user.profile.name}`}
                                fill
                                sizes="(max-width: 768px) 80vw, 320px"
                            />
                        </div>
                    </div>
                    <div className="md:col-span-8 w-full min-w-0">
                        <SummaryBio elevator={aboutMe.elevator} leadLine={aboutMe.leadLine}/>
                    </div>
                </div>
                <AboutHighlights highlights={aboutMe.highlights}/>
                <AboutFocusAreas focusAreas={aboutMe.focusAreas}/>
                <AboutSkills aboutMe={aboutMe}/>
                <AboutActions/>
            </div>
        </ContentContainer>
    );
};

export default AboutMe;
