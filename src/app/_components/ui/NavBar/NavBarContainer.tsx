import React from "react";
import Image from "next/image";
import Link from "next/link";
import {IImageData} from "@/app/_models/user";
import {siteConfig} from "@/site.config";

interface INavBarContainerProps {
    logo?: IImageData;
    children: React.ReactNode;
}

export const NavBarContainer: React.FC<INavBarContainerProps> = ({
    logo,
    children,
}) => {
    const resolvedLogo = logo ?? siteConfig.site.logo;

    return (
        <nav id="leftNavBar" aria-label="Primary navigation" className="w-full relative z-40">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center gap-4">
                <Link
                    href="/"
                    aria-label={`${siteConfig.site.name} home`}
                    className="inline-flex items-center gap-3 min-h-[44px] min-w-0 text-primary hover:opacity-90 transition-opacity"
                >
                    {resolvedLogo && (
                        <Image
                            className="rounded-full w-11 h-11 sm:w-12 sm:h-12 object-cover shrink-0"
                            src={resolvedLogo.image}
                            alt=""
                            sizes="48px"
                        />
                    )}
                    <span className="font-semibold text-base sm:text-lg text-primary truncate">
                        {siteConfig.site.name}
                    </span>
                </Link>
                {children}
            </div>
        </nav>
    );
};

export default NavBarContainer;
