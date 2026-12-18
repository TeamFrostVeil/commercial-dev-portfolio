import React from "react";
import ButtonGeneric from "@/app/_components/common/buttons/ButtonGeneric";
import StatusPage from "@/app/_components/common/StatusPage";
import {buildPageMetadata, pageSeo} from "@/app/_utilities/metadata";

export const metadata = buildPageMetadata(pageSeo.notFound);

/** Shown for unknown URLs and for sections switched off in src/site.config.ts. */
const NotFound: React.FC = () => {
    const styles = {
        code: "text-5xl font-bold mb-4",
        message: "text-lg mb-4",
    };

    return (
        <StatusPage>
            <h1 className={styles.code}>404</h1>
            <p className={styles.message}>This page doesn&apos;t exist or has moved.</p>
            <ButtonGeneric text="Back to home" url="/"/>
        </StatusPage>
    );
};

export default NotFound;
