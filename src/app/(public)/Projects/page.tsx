import {user} from "../../../../data/user";
import MainContainer from "@/app/_components/common/MainContainer";
import ProjectWorks from "@/app/_features/profile/ProjectWorks";
import React from "react";
import {requireSection} from "@/app/_utilities/siteSections";
import {buildPageMetadata, pageSeo} from "@/app/_utilities/metadata";

export const metadata = buildPageMetadata(pageSeo.projects);

const ProjectsPage: React.FC = () => {
    requireSection("projects");

    return (
        <MainContainer>
            <ProjectWorks userData={user}/>
        </MainContainer>
    );
};

export default ProjectsPage;
