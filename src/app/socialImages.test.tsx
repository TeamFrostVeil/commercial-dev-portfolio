/**
 * @jest-environment node
 */
import type {ReactElement} from "react";
import OpengraphImage, * as opengraph from "./opengraph-image";
import TwitterImage, * as twitter from "./twitter-image";
import {siteConfig} from "@/site.config";

jest.mock("next/og", () => ({
    ImageResponse: class extends Response {
        constructor(element: ReactElement) {
            const {renderToStaticMarkup} = jest.requireActual<typeof import("react-dom/server")>("react-dom/server");
            super(renderToStaticMarkup(element), {headers: {"content-type": "image/png"}});
        }
    },
}));

describe.each([
    ["OpengraphImage", opengraph, OpengraphImage],
    ["TwitterImage", twitter, TwitterImage],
] as const)("%s", (_name, route, Image) => {
    it("Given_TheRoute_When_ItsAltTextIsRead_Then_ItIsTheSiteName", () => {
        expect(route.alt).toBe(siteConfig.site.name);
    });

    it("Given_TheRoute_When_ItsSizeIsRead_Then_ItIs1200By630", () => {
        expect(route.size).toEqual({width: 1200, height: 630});
    });

    it("Given_TheRoute_When_ItsContentTypeIsRead_Then_ItIsPng", () => {
        expect(route.contentType).toBe("image/png");
    });

    it("Given_TheRoute_When_TheImageIsGenerated_Then_TheCardShowsTheSiteName", async () => {
        expect(await Image().text()).toContain(siteConfig.site.name);
    });
});
