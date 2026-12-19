import React from "react";
import {render, screen} from "@testing-library/react";
import ListBlock from "./ListBlock";

describe("ListBlock", () => {
    it("Given_TitleAndItems_When_Rendered_Then_DisplaysHeading", () => {
        render(<ListBlock title="Languages" listProps={["TypeScript", "C#"]}/>);

        expect(screen.getByRole("heading", {name: "Languages:"})).toBeInTheDocument();
    });

    it("Given_Items_When_Rendered_Then_RendersEachListItem", () => {
        render(<ListBlock title="Languages" listProps={["TypeScript", "C#"]}/>);

        expect(screen.getAllByRole("listitem")).toHaveLength(2);
    });

    it("Given_VerticalTrue_When_Rendered_Then_StacksListVertically", () => {
        render(<ListBlock title="Tools" listProps={["Docker"]} vertical={true}/>);

        expect(screen.getByRole("list")).toHaveClass("flex-col");
    });

    it("Given_VerticalFalse_When_Rendered_Then_WrapsListHorizontally", () => {
        render(<ListBlock title="Tools" listProps={["Docker"]} vertical={false}/>);

        expect(screen.getByRole("list")).toHaveClass("flex-wrap");
    });
});
