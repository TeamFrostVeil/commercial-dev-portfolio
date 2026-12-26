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
                    className="inline-flex items-center gap-2 sm:gap-3 min-h-[44px] min-w-0 text-primary hover:opacity-90 transition-opacity"
                >
                    {resolvedLogo && (
                        <Image
                            className="w-9 h-9 sm:w-11 sm:h-11 object-contain shrink-0"
                            src={resolvedLogo.image}
                            alt=""
                            sizes="44px"
                        />
                    )}
                    <span className="font-semibold text-sm sm:text-lg leading-tight text-primary">
                        {siteConfig.site.name}
                    </span>
                </Link>
                {children}
            </div>
        </nav>
    );
};

export default NavBarContainer;
