import React from "react";
import Image from "next/image";
import MainContainer from "@/app/_components/common/MainContainer";
import {siteConfig} from "@/site.config";

interface IStatusPageProps {
    children: React.ReactNode;
}

/** The frame shared by the 404 and error pages: the site logo above the page's own content. */
export const StatusPage: React.FC<IStatusPageProps> = ({children}) => {
    const styles = {
        content: "flex flex-col items-center text-center py-16 text-text dark:text-text-dark",
        logo: "rounded-full w-20 h-20 mb-6",
    };

    return (
        <MainContainer>
            <div className={styles.content}>
                <Image
                    className={styles.logo}
                    src={siteConfig.site.logo.image}
                    alt={siteConfig.site.logo.alt}
                />
                {children}
            </div>
        </MainContainer>
    );
};

export default StatusPage;
