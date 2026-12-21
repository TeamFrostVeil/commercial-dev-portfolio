"use client";

import React from "react";
import ButtonGeneric, {getButtonClassName} from "@/app/_components/common/buttons/ButtonGeneric";
import StatusPage from "@/app/_components/common/StatusPage";
import {siteConfig} from "@/site.config";

interface IErrorProps {
    error: Error & {digest?: string};
    reset: () => void;
}

/** Shown when a page throws while rendering. "Try again" asks Next.js to re-render the page. */
const ErrorPage: React.FC<IErrorProps> = ({reset}) => {
    const {heading, message, tryAgain, backToHome} = siteConfig.copy.errorPage;

    return (
        <StatusPage>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-primary">
                {heading}
            </h1>
            <p className="text-base leading-relaxed text-muted mb-2">
                {message}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto justify-center">
                <button type="button" onClick={reset} className={getButtonClassName(true)}>
                    {tryAgain}
                </button>
                <ButtonGeneric text={backToHome} url="/" isPrimary={false}/>
            </div>
        </StatusPage>
    );
};

export default ErrorPage;
