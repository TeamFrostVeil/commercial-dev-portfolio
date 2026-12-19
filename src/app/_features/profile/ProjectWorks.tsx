import React from "react";
import {IUserData} from "@/app/_models/user";
import ContentContainer from "@/app/_components/common/ContentContainer";
import FeaturedProject from "./FeaturedProject/FeaturedProject";
import OtherProjects from "./OtherProjects/OtherProjects";

interface IFeaturedProjectProps {
    userData: IUserData;
}

export const ProjectWorks: React.FC<IFeaturedProjectProps> = ({userData}) => {
    return (
        <ContentContainer id={"WorkSection"} title={"Projects"} subTitle={"Finished and Pipeline projects"}>
            <FeaturedProject projectWorks={userData.projects}/>
            <OtherProjects projectWorks={userData.subprojects}/>
        </ContentContainer>
    );
};

export default ProjectWorks;
