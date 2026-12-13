import React from "react";
import {IUserData} from "@/app/_models/user";
import NavBar from "./NavBar";
import {getEnabledNavigation} from "@/app/_utilities/siteSections";

interface IHeaderProps {
    profileMain: IUserData;
}

export const Header: React.FC<IHeaderProps> = ({profileMain}) => {
    const navigations = getEnabledNavigation();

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
