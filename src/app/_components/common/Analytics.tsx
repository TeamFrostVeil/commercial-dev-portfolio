import React from "react";
import Script from "next/script";
import {siteConfig} from "@/site.config";
import type {IAnalyticsConfig} from "@/app/_models/siteConfig";
import {resolveAnalyticsScripts} from "@/app/_utilities/analytics";

interface IAnalyticsProps {
    /** Defaults to siteConfig.analytics. Only overridden in tests. */
    config?: IAnalyticsConfig;
}

/**
 * Optional analytics scripts (Plausible, Umami or GA4), set in src/site.config.ts.
 * Renders nothing when analytics is off or the settings are invalid. See docs/analytics.md.
 */
export const Analytics: React.FC<IAnalyticsProps> = ({config = siteConfig.analytics}) => {
    const scripts = resolveAnalyticsScripts(config);
    if (scripts.length === 0) return null;

    return (
        <>
            {scripts.map((script) =>
                script.src ? (
                    <Script
                        key={script.id}
                        id={script.id}
                        src={script.src}
                        strategy="afterInteractive"
                        {...script.attributes}
                    />
                ) : (
                    <Script key={script.id} id={script.id} strategy="afterInteractive">
                        {script.inline}
                    </Script>
                ),
            )}
        </>
    );
};

export default Analytics;
