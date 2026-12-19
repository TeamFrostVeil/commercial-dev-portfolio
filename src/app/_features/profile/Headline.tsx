import React from "react";
import {IProfile, IProjectInfo} from "@/app/_models/user";
import ContentContainer from "@/app/_components/common/ContentContainer";
import PersonaContainer from "@/app/_features/profile/Headline/Standard/PersonaContainer";
import AvailabilityStatusContainer from "@/app/_features/profile/Headline/Standard/AvailabilityStatusContainer";
import ActionButtonContainer from "@/app/_features/profile/Headline/Standard/ActionButtonContainer";
import FeaturedProject from "@/app/_features/profile/FeaturedProject/FeaturedProject";
import {isSectionEnabled} from "@/app/_utilities/siteSections";

interface IHeadlineProps {
    headLine: IProfile;
    featuredProject: IProjectInfo[];
}

export const Headline: React.FC<IHeadlineProps> = ({headLine, featuredProject}) => {
    return (
        <ContentContainer id={"Headline"}>
            <div className="w-full">
                <PersonaContainer persona={headLine}/>
                <AvailabilityStatusContainer availability={headLine.workStatus}/>
                <ActionButtonContainer/>
                {isSectionEnabled("projects") && (
                    <FeaturedProject projectWorks={featuredProject}/>
                )}
            </div>
        </ContentContainer>
    );
};

export default Headline;
