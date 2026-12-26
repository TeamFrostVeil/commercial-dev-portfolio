import React from "react";
import {render, screen} from "@testing-library/react";
import ButtonGeneric from "./ButtonGeneric";

describe("ButtonGeneric", () => {
    it("Given_APrimaryButton_When_RenderedAsALink_Then_ItIsMarkedPrimary", () => {
        render(<ButtonGeneric text="View projects" url="/Projects" isPrimary/>);

        expect(screen.getByRole("link", {name: "View projects"})).toHaveAttribute("data-variant", "primary");
    });

    it("Given_ASecondaryButton_When_RenderedAsALink_Then_ItIsMarkedSecondary", () => {
        render(<ButtonGeneric text="View code" url="/code" isPrimary={false}/>);

        expect(screen.getByRole("link", {name: "View code"})).toHaveAttribute("data-variant", "secondary");
    });

    it("Given_NoVariant_When_RenderedAsALink_Then_ItIsMarkedPrimary", () => {
        render(<ButtonGeneric text="View projects" url="/Projects"/>);

        expect(screen.getByRole("link", {name: "View projects"})).toHaveAttribute("data-variant", "primary");
    });

    it("Given_APrimaryButton_When_RenderedAsADownload_Then_ItIsMarkedPrimary", () => {
        render(<ButtonGeneric text="Download resume" url="/Resume.pdf" isPrimary download="Resume.pdf"/>);

        expect(screen.getByRole("link", {name: "Download resume"})).toHaveAttribute("data-variant", "primary");
    });

    it("Given_ASecondaryButton_When_RenderedAsADownload_Then_ItIsMarkedSecondary", () => {
        render(<ButtonGeneric text="Download resume" url="/Resume.pdf" isPrimary={false} download="Resume.pdf"/>);

        expect(screen.getByRole("link", {name: "Download resume"})).toHaveAttribute("data-variant", "secondary");
    });

    it("Given_ADownloadButton_When_Rendered_Then_ItIsAnAnchor", () => {
        render(<ButtonGeneric text="Download resume" url="/Resume.pdf" download="Resume.pdf"/>);

        expect(screen.getByRole("link", {name: "Download resume"}).tagName).toBe("A");
    });
});
