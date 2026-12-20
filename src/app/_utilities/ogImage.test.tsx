/**
 * @jest-environment node
 */
import type {ReactElement} from "react";
import {ogImageAlt, ogImageContentType, ogImageSize, renderOgImage} from "./ogImage";
import {getDefaultDescription} from "@/app/_utilities/metadata";
import {siteConfig} from "@/site.config";

/**
 * next/og loads @vercel/og with a dynamic import, which Jest only allows with
 * --experimental-vm-modules. This stand-in records the card markup and options instead,
 * so the tests check what the card draws and how it is configured.
 */
jest.mock("next/og", () => ({
    ImageResponse: class extends Response {
        constructor(element: ReactElement, options?: {width?: number; height?: number}) {
            const {renderToStaticMarkup} = jest.requireActual<typeof import("react-dom/server")>("react-dom/server");
            super(renderToStaticMarkup(element), {
                headers: {
                    "content-type": "image/png",
                    "x-og-width": String(options?.width),
                    "x-og-height": String(options?.height),
                },
            });
        }
    },
}));

const cardMarkup = async (): Promise<string> => renderOgImage().text();

describe("ogImage", () => {
    it("Given_TheSiteConfig_When_TheSocialCardIsRendered_Then_TheSiteNameIsDrawn", async () => {
        expect(await cardMarkup()).toContain(siteConfig.site.name);
    });

    it("Given_TheSiteConfig_When_TheSocialCardIsRendered_Then_TheDefaultDescriptionIsDrawn", async () => {
        expect(await cardMarkup()).toContain(getDefaultDescription());
    });

    it("Given_TheSocialCard_When_ItIsRendered_Then_ItIs1200PixelsWide", () => {
        expect(renderOgImage().headers.get("x-og-width")).toBe("1200");
    });

    it("Given_TheSocialCard_When_ItIsRendered_Then_ItIs630PixelsTall", () => {
        expect(renderOgImage().headers.get("x-og-height")).toBe("630");
    });

    it("Given_TheSocialCardSize_When_Read_Then_ItIs1200By630", () => {
        expect(ogImageSize).toEqual({width: 1200, height: 630});
    });

    it("Given_TheSocialCardContentType_When_Read_Then_ItIsPng", () => {
        expect(ogImageContentType).toBe("image/png");
    });

    it("Given_TheSocialCardAltText_When_Read_Then_ItIsTheSiteName", () => {
        expect(ogImageAlt).toBe(siteConfig.site.name);
    });
});
