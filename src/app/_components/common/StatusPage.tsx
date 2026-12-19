import React from "react";
import Image from "next/image";
import MainContainer from "@/app/_components/common/MainContainer";
import {siteConfig} from "@/site.config";

interface IStatusPageProps {
    children: React.ReactNode;
}

/** The frame shared by the 404 and error pages: the site logo above the page's own content. */
export const StatusPage: React.FC<IStatusPageProps> = ({children}) => {
    return (
        <MainContainer>
            <div className="flex flex-col items-center text-center py-16 text-primary gap-3">
                <Image
                    className="rounded-full w-20 h-20 mb-3 object-cover"
                    src={siteConfig.site.logo.image}
                    alt={siteConfig.site.logo.alt}
                    sizes="80px"
                />
                {children}
            </div>
        </MainContainer>
    );
};

export default StatusPage;
