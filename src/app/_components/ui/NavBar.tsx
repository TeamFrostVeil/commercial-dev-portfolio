"use client";

import React, {useCallback, useEffect, useRef, useState, useSyncExternalStore} from "react";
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

/** Id shared by the burger button's aria-controls and the mobile drawer. */
export const MOBILE_NAV_DRAWER_ID = "mobile-nav-drawer";

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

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
    const burgerRef = useRef<HTMLButtonElement>(null);
    const drawerRef = useRef<HTMLDivElement>(null);

    const drawerLinks = (): HTMLElement[] =>
        Array.from(drawerRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) ?? []);

    /** Closes the drawer and returns focus to the burger button. */
    const closeMenu = useCallback(() => {
        setMenuOpen(false);
        burgerRef.current?.focus();
    }, []);

    // Move focus into the drawer when it opens.
    useEffect(() => {
        if (menuOpen) {
            drawerLinks()[0]?.focus();
        }
    }, [menuOpen]);

    // While open: Escape closes the drawer, and Tab / Shift+Tab cycle through the drawer links and the burger button.
    useEffect(() => {
        if (!menuOpen) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                closeMenu();
                return;
            }
            if (event.key !== "Tab") return;

            // DOM order: the burger button comes before the drawer links.
            const cycle = [burgerRef.current, ...drawerLinks()].filter(
                (element): element is HTMLElement => element !== null,
            );
            if (cycle.length === 0) return;

            const first = cycle[0];
            const last = cycle[cycle.length - 1];
            const active = document.activeElement;

            if (!cycle.includes(active as HTMLElement)) {
                event.preventDefault();
                first.focus();
            } else if (event.shiftKey && active === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && active === last) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [menuOpen, closeMenu]);

    // Close the drawer if the viewport grows to the desktop layout, where the burger is hidden.
    useEffect(() => {
        if (!menuOpen || typeof window.matchMedia !== "function") return;
        const desktop = window.matchMedia("(min-width: 640px)");
        const onChange = () => {
            if (desktop.matches) setMenuOpen(false);
        };
        desktop.addEventListener("change", onChange);
        return () => desktop.removeEventListener("change", onChange);
    }, [menuOpen]);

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
        <div className="relative w-full">
            {menuOpen && (
                <div
                    data-testid="mobile-nav-backdrop"
                    aria-hidden="true"
                    onClick={() => closeMenu()}
                    className="sm:hidden fixed inset-0 z-30 bg-black/40"
                />
            )}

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
                        ref={burgerRef}
                        type="button"
                        className="sm:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-md text-primary hover:bg-surface transition-colors"
                        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={menuOpen}
                        aria-controls={MOBILE_NAV_DRAWER_ID}
                        onClick={() => {
                            if (menuOpen) {
                                closeMenu();
                            } else {
                                setMenuOpen(true);
                            }
                        }}
                    >
                        <FontAwesomeIcon icon={menuOpen ? faXmark : faBars}/>
                    </button>
                </div>
            </NavBarContainer>

            {/*
              Kept mounted so aria-controls always points at an element. When closed the drawer is
              `invisible` (visibility: hidden), taken out of flow (`absolute`) so it leaves no gap, and
              `inert`, so its links are not tabbable and are hidden from screen readers.
            */}
            <div
                ref={drawerRef}
                id={MOBILE_NAV_DRAWER_ID}
                inert={!menuOpen}
                aria-hidden={!menuOpen}
                className={`sm:hidden z-40 w-full border-t border-border/30 bg-surface px-4 pt-2 pb-5 transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
                    menuOpen
                        ? "relative visible opacity-100 translate-y-0"
                        : "absolute invisible opacity-0 -translate-y-2 pointer-events-none"
                }`}
            >
                <ul className="flex flex-col gap-1">
                    {navigations.map((nav) => {
                        const active = isActivePath(nav.path);
                        return (
                            <li key={nav.label}>
                                <Link
                                    href={nav.path}
                                    aria-current={active ? "page" : undefined}
                                    onClick={() => closeMenu()}
                                    className={`flex items-center min-h-[44px] py-2 rounded-md text-base text-primary hover:bg-page transition-colors ${
                                        active
                                            ? "bg-page font-semibold border-l-[3px] border-accent pl-[calc(0.75rem-3px)] pr-3"
                                            : "px-3"
                                    }`}
                                >
                                    {nav.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
};

export default NavBar;
