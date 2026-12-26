import React from "react";
import {IJobInfo} from "@/app/_models/user";
import ContentContainer from "@/app/_components/common/ContentContainer";
import TabSelector from "./Experience/Standard/TabSelector";

interface IExperienceProps {
    jobExperience: IJobInfo[];
}

export const Experience: React.FC<IExperienceProps> = ({jobExperience}) => {
    return (
        <ContentContainer id={"ExperienceSection"} title={"Experience"}>
            <div className="w-full border border-border/25 shadow-sm dark:shadow-none dark:ring-1 dark:ring-white/5 rounded-lg bg-surface/40 p-4 sm:p-6">
                <TabSelector jobExperience={jobExperience}/>
            </div>
        </ContentContainer>
    );
};

export default Experience;
