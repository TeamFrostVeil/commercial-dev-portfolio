import React from "react";
import {IUserData} from "@/app/_models/user";
import NavBar from "./NavBar";
import {getEnabledNavigation} from "@/app/_utilities/siteSections";
import {siteConfig} from "@/site.config";

interface IHeaderProps {
    profileMain: IUserData;
}

export const Header: React.FC<IHeaderProps> = ({profileMain}) => {
    const navigations = getEnabledNavigation();

    return (
        <header className="w-full border-b border-border/30 bg-page text-primary">
            <NavBar
                navigations={navigations}
                logo={profileMain.profile.logo ?? siteConfig.site.logo}
                showThemeChange={true}
            />
        </header>
    );
};

export default Header;
