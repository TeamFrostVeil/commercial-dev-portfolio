import React from "react";
import ButtonGeneric from "@/app/_components/common/buttons/ButtonGeneric";
import StatusPage from "@/app/_components/common/StatusPage";
import {buildPageMetadata, pageSeo} from "@/app/_utilities/metadata";
import {siteConfig} from "@/site.config";

export const metadata = buildPageMetadata(pageSeo.notFound);

/** Shown for unknown URLs and for sections switched off in src/site.config.ts. */
const NotFound: React.FC = () => {
    const {heading, message, backToHome} = siteConfig.copy.notFound;

    return (
        <StatusPage>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-primary">{heading}</h1>
            <p className="text-base leading-relaxed text-muted mb-2">
                {message}
            </p>
            <ButtonGeneric text={backToHome} url="/" isPrimary={true}/>
        </StatusPage>
    );
};

export default NotFound;
