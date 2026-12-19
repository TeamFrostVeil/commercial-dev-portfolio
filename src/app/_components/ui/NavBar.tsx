"use client";

import React, {useState, useSyncExternalStore} from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {useTheme} from "next-themes";
import {faBars, faMoon, faSun, faXmark} from "@fortawesome/free-solid-svg-icons";
import {INavigation} from "@/app/_models/navigation";
import {IImageData} from "@/app/_models/user";
import NavBarContainer from "./NavBar/NavBarContainer";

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
    const pathname = usePathname();
    const {systemTheme, theme, setTheme} = useTheme();
    const [menuOpen, setMenuOpen] = useState(false);

    // The saved theme is only known in the browser, so the server HTML and the first
    // client render show a placeholder. The real icon is shown once mounted.
    const mounted = useSyncExternalStore(subscribeToNothing, getClientSnapshot, getServerSnapshot);

    const isActivePath = (path: string): boolean => {
        if (!pathname) return false;
        return pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));
    };

    const renderThemeChanger = () => {
        const buttonClass =
            "inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-md text-primary hover:bg-surface transition-colors";

        if (!mounted) {
            return (
                <button
                    type="button"
                    className={buttonClass}
                    aria-hidden="true"
                    tabIndex={-1}
                >
                    <FontAwesomeIcon icon={faMoon} className="invisible"/>
                </button>
            );
        }

        const currentTheme = theme === "system" ? systemTheme : theme;

        if (currentTheme === "dark") {
            return (
                <button
                    type="button"
                    aria-label="Switch to light mode"
                    className={buttonClass}
                    onClick={() => setTheme("light")}
                >
                    <FontAwesomeIcon icon={faSun}/>
                </button>
            );
        }

        return (
            <button
                type="button"
                aria-label="Switch to dark mode"
                className={buttonClass}
                onClick={() => setTheme("dark")}
            >
                <FontAwesomeIcon icon={faMoon}/>
            </button>
        );
    };

    return (
        <div className="w-full">
            <NavBarContainer logo={logo}>
                <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                    <ul className="hidden sm:flex items-center gap-1">
                        {navigations.map((nav) => {
                            const active = isActivePath(nav.path);
                            return (
                                <li key={nav.label}>
                                    <Link
                                        href={nav.path}
                                        aria-current={active ? "page" : undefined}
                                        className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 py-2 rounded-md text-base text-primary hover:bg-surface transition-colors ${
                                            active ? "font-semibold underline underline-offset-4 decoration-2" : ""
                                        }`}
                                    >
                                        {nav.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    {showThemeChange && renderThemeChanger()}

                    <button
                        type="button"
                        className="sm:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-md text-primary hover:bg-surface transition-colors"
                        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((prev) => !prev)}
                    >
                        <FontAwesomeIcon icon={menuOpen ? faXmark : faBars}/>
                    </button>
                </div>
            </NavBarContainer>

            {menuOpen && (
                <div className="sm:hidden border-t border-border/30 bg-surface px-4 py-3">
                    <ul className="flex flex-col gap-1">
                        {navigations.map((nav) => {
                            const active = isActivePath(nav.path);
                            return (
                                <li key={nav.label}>
                                    <Link
                                        href={nav.path}
                                        aria-current={active ? "page" : undefined}
                                        onClick={() => setMenuOpen(false)}
                                        className={`flex items-center min-h-[44px] px-3 py-2 rounded-md text-base text-primary hover:bg-page transition-colors ${
                                            active ? "font-semibold underline underline-offset-4 decoration-2" : ""
                                        }`}
                                    >
                                        {nav.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default NavBar;
