"use client";

import React from "react";
import Image from "next/image";
import MainContainer from "@/app/_components/common/MainContainer";
import ButtonGeneric from "@/app/_components/common/buttons/ButtonGeneric";
import {siteConfig} from "@/site.config";

interface IErrorProps {
    error: Error & {digest?: string};
    reset: () => void;
}

/** Shown when a page throws while rendering. "Try again" asks Next.js to re-render the page. */
const ErrorPage: React.FC<IErrorProps> = ({reset}) => {
    const styles = {
        content: "flex flex-col items-center text-center py-16 text-text dark:text-text-dark",
        logo: "rounded-full w-20 h-20 mb-6",
        message: "text-3xl font-bold mb-4",
        detail: "text-lg mb-2",
        retry:
            "inline-flex items-center justify-center w-full sm:w-auto mx-0 sm:mx-2 mb-2 mt-4 sm:mt-2 px-4 py-2 text-base sm:text-lg border border-solid rounded-md bg-primary-dark border-primary text-text-dark",
    };

    return (
        <MainContainer>
            <div className={styles.content}>
                <Image
                    className={styles.logo}
                    src={siteConfig.site.logo.image}
                    alt={siteConfig.site.logo.alt}
                />
                <h1 className={styles.message}>Something went wrong.</h1>
                <p className={styles.detail}>Try again, or head back home.</p>
                <button type="button" onClick={reset} className={styles.retry}>
                    Try again
                </button>
                <ButtonGeneric text="Back to home" url="/" isPrimary={false}/>
            </div>
        </MainContainer>
    );
};

export default ErrorPage;
