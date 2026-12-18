import {ImageResponse} from "next/og";
import {siteConfig} from "@/site.config";
import {getDefaultDescription} from "@/app/_utilities/metadata";

export const ogImageSize = {width: 1200, height: 630};
export const ogImageContentType = "image/png";
export const ogImageAlt = siteConfig.site.name;

const colors = {
    background: "#292524",
    border: "#57534e",
    title: "#f5f5f4",
    subtitle: "#94a3b8",
};

/** Neutral 1200x630 social card built from site.name and seo.description. */
export const renderOgImage = (): ImageResponse =>
    new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    backgroundColor: colors.background,
                    padding: 32,
                }}
            >
                <div
                    style={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        border: `2px solid ${colors.border}`,
                        borderRadius: 24,
                        padding: "0 48px",
                    }}
                >
                    <div style={{display: "flex", fontSize: 88, fontWeight: 700, color: colors.title, lineHeight: 1.1}}>
                        {siteConfig.site.name}
                    </div>
                    <div style={{display: "flex", marginTop: 28, fontSize: 40, color: colors.subtitle, lineHeight: 1.3}}>
                        {getDefaultDescription()}
                    </div>
                </div>
            </div>
        ),
        ogImageSize,
    );
