import React from "react";
import {IUserData} from "@/app/_models/user";
import Headline from "./Headline";
import Testimonials from "@/app/_features/testimonials/Testimonials";
import MainContainer from "@/app/_components/common/MainContainer";

interface IProfileMainProps {
    profileMain: IUserData;
}

export const ProfileMain: React.FC<IProfileMainProps> = ({
    profileMain,
}) => {
    return (
        <MainContainer>
            <Headline headLine={profileMain.profile} featuredProject={profileMain.projects}/>
            <Testimonials testimonials={profileMain.testimonials}/>
        </MainContainer>
    );
};

export default ProfileMain;
