import AboutMe from "@/app/_features/profile/AboutMe";
import {user} from "../../../../data/user";
import MainContainer from "@/app/_components/common/MainContainer";
import React from "react";

const AboutMePage: React.FC = () => {
    return (
        <MainContainer>
            <AboutMe aboutMe={user.aboutMe}/>
        </MainContainer>
    );
};

export default AboutMePage;
