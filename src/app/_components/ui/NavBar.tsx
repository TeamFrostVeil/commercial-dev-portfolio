"use client";

import React, {useSyncExternalStore} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {useTheme} from "next-themes";
import {faMoon, faSun} from "@fortawesome/free-solid-svg-icons";
import {INavigation} from "@/app/_models/navigation";
import {IImageData} from "@/app/_models/user";
import NavBarContainer from "./NavBar/NavBarContainer";
import NavBarStandardView from "./NavBar/NavBarStandardView";
import NavBarMobileView from "./NavBar/NavBarMobileView";

interface INavBarProps {
    navigations: INavigation[];
    logo?: IImageData;
    showThemeChange: boolean;
}

const subscribeToNothing = () => () => undefined;
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export const NavBar: React.FC<INavBarProps> = ({
                                                   navigations,
                                                   logo,
                                                   showThemeChange,
                                               }) => {
    const {systemTheme, theme, setTheme} = useTheme();
    // The saved theme is only known in the browser, so the server HTML and the first
    // client render show a placeholder. The real icon is shown once mounted.
    const mounted = useSyncExternalStore(subscribeToNothing, getClientSnapshot, getServerSnapshot);

    const styles = {
        lightText: `text-text-dark`,
        darkText: `text-text`,
    };

    const renderThemeChanger = () => {
        if (!mounted) {
            return (
                <button type="button" className={styles.darkText} aria-hidden="true" tabIndex={-1}>
                    <FontAwesomeIcon icon={faMoon} className="invisible"/>
                </button>
            );
        }

        const currentTheme = theme === "system" ? systemTheme : theme;

        if (currentTheme === "dark") {
            return (
                <button className={styles.lightText} onClick={() => setTheme("light")}>
                    <FontAwesomeIcon icon={faSun}/>
                </button>
            );
        } else {
            return (
                <button className={styles.darkText} onClick={() => setTheme("dark")}>
                    <FontAwesomeIcon icon={faMoon}/>
                </button>
            );
        }
    };

    return (
        <NavBarContainer logo={logo}>
            <NavBarStandardView
                navigations={navigations}
                renderThemeChanger={renderThemeChanger}
                showThemeChange={showThemeChange}
            />
            {/* Mobile Button and Menu */}
            <NavBarMobileView navigations={navigations}/>
        </NavBarContainer>
    );
};

export default NavBar;
