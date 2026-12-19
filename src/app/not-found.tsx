import React from "react";
import ButtonGeneric from "@/app/_components/common/buttons/ButtonGeneric";
import StatusPage from "@/app/_components/common/StatusPage";
import {buildPageMetadata, pageSeo} from "@/app/_utilities/metadata";

export const metadata = buildPageMetadata(pageSeo.notFound);

/** Shown for unknown URLs and for sections switched off in src/site.config.ts. */
const NotFound: React.FC = () => {
    return (
        <StatusPage>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-primary">404</h1>
            <p className="text-base leading-relaxed text-muted mb-2">
                This page doesn&apos;t exist or has moved.
            </p>
            <ButtonGeneric text="Back to home" url="/" isPrimary={true}/>
        </StatusPage>
    );
};

export default NotFound;
