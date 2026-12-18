import React from "react";
import {buildStructuredData, serializeJsonLd} from "@/app/_utilities/structuredData";

/** Server-rendered JSON-LD (WebSite + Person) for search engines. */
export const JsonLd: React.FC = () => (
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: serializeJsonLd(buildStructuredData())}}
    />
);

export default JsonLd;
