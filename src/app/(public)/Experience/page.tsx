import {user} from "../../../../data/user";
import MainContainer from "@/app/_components/common/MainContainer";
import Experience from "@/app/_features/profile/Experience";
import React from "react";
import {requireSection} from "@/app/_utilities/siteSections";
import {buildPageMetadata, pageSeo} from "@/app/_utilities/metadata";

export const metadata = buildPageMetadata(pageSeo.experience);

const ExperiencePage: React.FC = () => {
    requireSection("experience");

    return (
        <MainContainer>
            <Experience jobExperience={user.jobs}/>
        </MainContainer>
    );
};

export default ExperiencePage;
