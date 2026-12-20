import React from "react";
import {render, screen, within} from "@testing-library/react";
import ListBlock from "./ListBlock";

describe("ListBlock", () => {
    it("Given_TitleAndItems_When_Rendered_Then_DisplaysHeading", () => {
        render(<ListBlock title="Languages" listProps={["TypeScript", "C#"]}/>);

        expect(screen.getByRole("heading", {name: "Languages:"})).toBeInTheDocument();
    });

    it("Given_Items_When_Rendered_Then_RendersEachListItem", () => {
        render(<ListBlock title="Languages" listProps={["TypeScript", "C#"]}/>);

        expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(["TypeScript", "C#"]);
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
