"use client";

import React from "react";
import ButtonGeneric, {getButtonClassName} from "@/app/_components/common/buttons/ButtonGeneric";
import StatusPage from "@/app/_components/common/StatusPage";

interface IErrorProps {
    error: Error & {digest?: string};
    reset: () => void;
}

/** Shown when a page throws while rendering. "Try again" asks Next.js to re-render the page. */
const ErrorPage: React.FC<IErrorProps> = ({reset}) => {
    return (
        <StatusPage>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-primary">
                Something went wrong.
            </h1>
            <p className="text-base leading-relaxed text-muted mb-2">
                Try again, or head back home.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto justify-center">
                <button type="button" onClick={reset} className={getButtonClassName(true)}>
                    Try again
                </button>
                <ButtonGeneric text="Back to home" url="/" isPrimary={false}/>
            </div>
        </StatusPage>
    );
};

export default ErrorPage;
