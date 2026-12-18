import AboutMe from "@/app/_features/profile/AboutMe";
import {user} from "../../../../data/user";
import MainContainer from "@/app/_components/common/MainContainer";
import React from "react";
import {requireSection} from "@/app/_utilities/siteSections";
import {buildPageMetadata, pageSeo} from "@/app/_utilities/metadata";

export const metadata = buildPageMetadata(pageSeo.about);

const AboutMePage: React.FC = () => {
    requireSection("about");

    return (
        <MainContainer>
            <AboutMe aboutMe={user.aboutMe}/>
        </MainContainer>
    );
};

export default AboutMePage;
