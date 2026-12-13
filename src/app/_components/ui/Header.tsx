import React from "react";
import {IUserData} from "@/app/_models/user";
import NavBar from "./NavBar";
import {siteConfig} from "@/site.config";
import {getEnabledNavigation} from "@/app/_utilities/siteSections";
import type {ISiteConfig} from "@/app/_models/siteConfig";

interface IHeaderProps {
    profileMain: IUserData;
    config?: Pick<ISiteConfig, "sections" | "navigation">;
}

export const Header: React.FC<IHeaderProps> = ({profileMain, config = siteConfig}) => {
    const navigations = getEnabledNavigation(config);

    return (
        <header className="flex flex-row w-full">
            <NavBar
                navigations={navigations}
                logo={profileMain.profile.logo}
                showThemeChange={true}
            />
        </header>
    );
};

export default Header;
