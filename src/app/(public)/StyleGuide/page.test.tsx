import React from "react";
import {render, screen} from "@testing-library/react";
import {siteConfig} from "@/site.config";
import StyleGuidePage, {metadata} from "./page";

jest.mock("next/navigation", () => ({
    notFound: () => {
        throw new Error("NEXT_NOT_FOUND");
    },
}));

describe("StyleGuide page", () => {
    beforeEach(() => {
        siteConfig.sections.styleGuide = true;
    });

    afterEach(() => {
        siteConfig.sections.styleGuide = true;
    });

    it("Given_StyleGuideSwitchedOn_When_PageIsOpened_Then_TheStyleGuideHeadingIsRendered", () => {
        render(<StyleGuidePage/>);

        expect(screen.getByRole("heading", {level: 1, name: "Style Guide"})).toBeInTheDocument();
    });

    it("Given_StyleGuideSwitchedOn_When_PageIsOpened_Then_ExactlyOneH1IsRendered", () => {
        const {container} = render(<StyleGuidePage/>);

        expect(container.querySelectorAll("h1")).toHaveLength(1);
    });

    it("Given_StyleGuideSwitchedOff_When_PageIsOpened_Then_NotFoundIsRaised", () => {
        siteConfig.sections.styleGuide = false;

        expect(() => render(<StyleGuidePage/>)).toThrow("NEXT_NOT_FOUND");
    });

    it("Given_ThePageMetadata_When_Read_Then_TheCanonicalPathIsStyleGuide", () => {
        expect(metadata.alternates).toEqual({canonical: "/StyleGuide"});
    });

    it("Given_ThePageMetadata_When_Read_Then_TheOpenGraphUrlIsStyleGuide", () => {
        expect(metadata.openGraph).toMatchObject({url: "/StyleGuide"});
    });

    it("Given_ThePageMetadata_When_Read_Then_TheTitleIsStyleGuide", () => {
        expect(metadata.title).toBe("Style Guide");
    });
});
