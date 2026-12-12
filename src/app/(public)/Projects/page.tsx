import {user} from "../../../../data/user";
import MainContainer from "@/app/_components/common/MainContainer";
import ProjectWorks from "@/app/_features/profile/ProjectWorks";
import React from "react";

const ProjectsPage: React.FC = () => {
    return (
        <MainContainer>
            <ProjectWorks userData={user}/>
        </MainContainer>
    );
};

export default ProjectsPage;
