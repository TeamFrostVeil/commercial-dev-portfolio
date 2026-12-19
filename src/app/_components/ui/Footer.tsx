import React from "react";
import {IUserData} from "@/app/_models/user";
import ThreeQuarterView from "./SubViews/ThreeQuarterView";
import CopyrightText from "./Footer/CopyrightText";
import SocialMediaIcons from "./Footer/SocialMediaIcons";

interface IFooterProps {
    profileMain: IUserData;
}

export const Footer: React.FC<IFooterProps> = ({profileMain}) => {
    return (
        <footer className="w-full text-center mt-auto bg-page text-primary">
            <ThreeQuarterView divider={true}>
                <CopyrightText text={profileMain.profile.name}/>
                <SocialMediaIcons socialMedia={profileMain.contactInfo.socials}/>
            </ThreeQuarterView>
        </footer>
    );
};

export default Footer;
