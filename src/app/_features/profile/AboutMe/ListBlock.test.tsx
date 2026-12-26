import React from "react";
import {render, screen, within} from "@testing-library/react";
import ListBlock from "./ListBlock";

const PILL_CLASSES = ["rounded-full", "not-italic", "border", "border-border/25", "bg-surface", "text-primary", "px-3", "py-1", "text-sm"];

describe("ListBlock", () => {
    it("Given_TitleAndItems_When_Rendered_Then_DisplaysHeading", () => {
        render(<ListBlock title="Languages" listProps={["TypeScript", "C#"]}/>);

        expect(screen.getByRole("heading", {name: "Languages"})).toBeInTheDocument();
    });

    it("Given_DefaultHeadingLevel_When_Rendered_Then_HeadingIsLevelTwo", () => {
        render(<ListBlock title="Languages" listProps={["TypeScript"]}/>);

        expect(screen.getByRole("heading", {name: "Languages"}).tagName).toBe("H2");
    });

    it("Given_HeadingLevelThree_When_Rendered_Then_HeadingIsLevelThree", () => {
        render(<ListBlock title="Languages" listProps={["TypeScript"]} headingLevel={3}/>);

        expect(screen.getByRole("heading", {name: "Languages"}).tagName).toBe("H3");
    });

    it("Given_Items_When_Rendered_Then_RendersEachListItem", () => {
        render(<ListBlock title="Languages" listProps={["TypeScript", "C#"]}/>);

        expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(["TypeScript", "C#"]);
    });

    it("Given_Items_When_Rendered_Then_ListIsLabelledByItsHeading", () => {
        render(<ListBlock title="Languages" listProps={["TypeScript"]}/>);

        expect(screen.getByRole("list", {name: "Languages"})).toBeInTheDocument();
    });

    it.each(PILL_CLASSES)("Given_Items_When_Rendered_Then_EachPillHasClass_%s", (pillClass) => {
        render(<ListBlock title="Languages" listProps={["TypeScript"]}/>);

        expect(screen.getByRole("listitem")).toHaveClass(pillClass);
    });

    it("Given_Items_When_Rendered_Then_PillsAreNotItalic", () => {
        render(<ListBlock title="Languages" listProps={["TypeScript"]}/>);

        expect(screen.getByRole("listitem")).not.toHaveClass("italic");
    });

    it("Given_Items_When_Rendered_Then_PillsAreNotFocusable", () => {
        const {container} = render(<ListBlock title="Languages" listProps={["TypeScript", "C#"]}/>);

        expect(container.querySelectorAll("a, button, [tabindex]")).toHaveLength(0);
    });

    it("Given_VerticalTrue_When_Rendered_Then_EveryItemIsListed", () => {
        render(<ListBlock title="Tools" listProps={["Docker", "Azure"]} vertical={true}/>);

        expect(within(screen.getByRole("list")).getAllByRole("listitem")).toHaveLength(2);
    });

    it("Given_VerticalFalse_When_Rendered_Then_EveryItemIsListed", () => {
        render(<ListBlock title="Tools" listProps={["Docker", "Azure"]} vertical={false}/>);

        expect(within(screen.getByRole("list")).getAllByRole("listitem")).toHaveLength(2);
    });

    it("Given_NoItems_When_Rendered_Then_TheListIsEmpty", () => {
        render(<ListBlock title="Tools" listProps={[]}/>);

        expect(screen.queryAllByRole("listitem")).toHaveLength(0);
    });
});
