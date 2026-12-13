import React from "react";
import Image from "next/image";
import MainContainer from "@/app/_components/common/MainContainer";
import ButtonGeneric from "@/app/_components/common/buttons/ButtonGeneric";
import {siteConfig} from "@/site.config";

/** Shown for unknown URLs and for sections switched off in src/site.config.ts. */
const NotFound: React.FC = () => {
    const styles = {
        content: "flex flex-col items-center text-center py-16 text-text dark:text-text-dark",
        logo: "rounded-full w-20 h-20 mb-6",
        code: "text-5xl font-bold mb-4",
        message: "text-lg mb-4",
    };

    return (
        <MainContainer>
            <div className={styles.content}>
                <Image
                    className={styles.logo}
                    src={siteConfig.site.logo.image}
                    alt={siteConfig.site.logo.alt}
                />
                <h1 className={styles.code}>404</h1>
                <p className={styles.message}>This page doesn&apos;t exist or has moved.</p>
                <ButtonGeneric text="Back to home" url="/"/>
            </div>
        </MainContainer>
    );
};

export default NotFound;
