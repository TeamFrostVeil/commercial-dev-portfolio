"use client";

import React from "react";
import ButtonGeneric from "@/app/_components/common/buttons/ButtonGeneric";
import StatusPage from "@/app/_components/common/StatusPage";

interface IErrorProps {
    error: Error & {digest?: string};
    reset: () => void;
}

/** Shown when a page throws while rendering. "Try again" asks Next.js to re-render the page. */
const ErrorPage: React.FC<IErrorProps> = ({reset}) => {
    const styles = {
        message: "text-3xl font-bold mb-4",
        detail: "text-lg mb-2",
        retry:
            "inline-flex items-center justify-center w-full sm:w-auto mx-0 sm:mx-2 mb-2 mt-4 sm:mt-2 px-4 py-2 text-base sm:text-lg border border-solid rounded-md bg-primary-dark border-primary text-text-dark",
    };

    return (
        <StatusPage>
            <h1 className={styles.message}>Something went wrong.</h1>
            <p className={styles.detail}>Try again, or head back home.</p>
            <button type="button" onClick={reset} className={styles.retry}>
                Try again
            </button>
            <ButtonGeneric text="Back to home" url="/" isPrimary={false}/>
        </StatusPage>
    );
};

export default ErrorPage;
