import React from "react";
import {fireEvent, render, screen} from "@testing-library/react";
import ProjectImageCarousel from "./ProjectImageCarousel";
import type {IImageData} from "@/app/_models/user";

const image = (name: string): IImageData => ({image: {src: "/" + name + ".png", width: 16, height: 10}, alt: name});
const images = [image("first"), image("second"), image("third")];

const shownAlt = () => screen.getAllByRole("img")[0].getAttribute("alt");
const currentDot = () =>
    screen.getAllByRole("button", {name: /^Go to image/}).find((dot) => dot.getAttribute("aria-current") === "true");

describe("ProjectImageCarousel", () => {
    it("Given_NoImages_When_Rendered_Then_AFallbackMessageIsShown", () => {
        render(<ProjectImageCarousel images={[]}/>);

        expect(screen.getByText("No preview available")).toBeInTheDocument();
    });

    it("Given_NoImages_When_Rendered_Then_NoImageIsShown", () => {
        render(<ProjectImageCarousel images={[]}/>);

        expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });

    it("Given_Images_When_Rendered_Then_TheFirstImageIsShown", () => {
        render(<ProjectImageCarousel images={images}/>);

        expect(shownAlt()).toBe("first");
    });

    it("Given_OneImage_When_Rendered_Then_NoNextButtonIsShown", () => {
        render(<ProjectImageCarousel images={[image("only")]}/>);

        expect(screen.queryByRole("button", {name: "Next image for Project"})).not.toBeInTheDocument();
    });

    it("Given_OneImage_When_Rendered_Then_NoPreviousButtonIsShown", () => {
        render(<ProjectImageCarousel images={[image("only")]}/>);

        expect(screen.queryByRole("button", {name: "Previous image for Project"})).not.toBeInTheDocument();
    });

    it("Given_OneImage_When_Rendered_Then_NoPaginationDotsAreShown", () => {
        render(<ProjectImageCarousel images={[image("only")]}/>);

        expect(screen.queryByRole("button", {name: /^Go to image/})).not.toBeInTheDocument();
    });

    it("Given_OneImage_When_Rendered_Then_TheImageIsShown", () => {
        render(<ProjectImageCarousel images={[image("only")]}/>);

        expect(shownAlt()).toBe("only");
    });

    it("Given_Images_When_NextIsClicked_Then_TheSecondImageIsShown", () => {
        render(<ProjectImageCarousel images={images}/>);
        fireEvent.click(screen.getByRole("button", {name: "Next image for Project"}));

        expect(shownAlt()).toBe("second");
    });

    it("Given_TheFirstImage_When_PreviousIsClicked_Then_ItWrapsToTheLastImage", () => {
        render(<ProjectImageCarousel images={images}/>);
        fireEvent.click(screen.getByRole("button", {name: "Previous image for Project"}));

        expect(shownAlt()).toBe("third");
    });

    it("Given_TheLastImage_When_NextIsClicked_Then_ItWrapsToTheFirstImage", () => {
        render(<ProjectImageCarousel images={images}/>);
        fireEvent.click(screen.getByRole("button", {name: "Previous image for Project"}));
        fireEvent.click(screen.getByRole("button", {name: "Next image for Project"}));

        expect(shownAlt()).toBe("first");
    });

    it("Given_Images_When_ADotIsClicked_Then_ThatImageIsShown", () => {
        render(<ProjectImageCarousel images={images}/>);
        fireEvent.click(screen.getByRole("button", {name: "Go to image 3 for Project"}));

        expect(shownAlt()).toBe("third");
    });

    it("Given_AFocusedCarousel_When_TheRightArrowKeyIsPressed_Then_TheNextImageIsShown", () => {
        render(<ProjectImageCarousel images={images}/>);
        fireEvent.keyDown(screen.getByRole("region", {name: "Project images"}), {key: "ArrowRight"});

        expect(shownAlt()).toBe("second");
    });

    it("Given_AFocusedCarousel_When_TheLeftArrowKeyIsPressed_Then_ThePreviousImageIsShown", () => {
        render(<ProjectImageCarousel images={images}/>);
        fireEvent.keyDown(screen.getByRole("region", {name: "Project images"}), {key: "ArrowLeft"});

        expect(shownAlt()).toBe("third");
    });

    it("Given_Images_When_AnotherKeyIsPressed_Then_TheImageStays", () => {
        render(<ProjectImageCarousel images={images}/>);
        fireEvent.keyDown(screen.getByRole("region", {name: "Project images"}), {key: "Enter"});

        expect(shownAlt()).toBe("first");
    });

    it("Given_Images_When_Rendered_Then_TheFirstDotIsMarkedAsCurrent", () => {
        render(<ProjectImageCarousel images={images}/>);

        expect(currentDot()).toBe(screen.getByRole("button", {name: "Go to image 1 for Project"}));
    });

    it("Given_Images_When_NextIsClicked_Then_TheSecondDotIsMarkedAsCurrent", () => {
        render(<ProjectImageCarousel images={images}/>);
        fireEvent.click(screen.getByRole("button", {name: "Next image for Project"}));

        expect(currentDot()).toBe(screen.getByRole("button", {name: "Go to image 2 for Project"}));
    });
});
