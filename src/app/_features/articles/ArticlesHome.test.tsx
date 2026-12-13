import React from "react";
import {render, screen} from "@testing-library/react";
import ArticlesHome from "./ArticlesHome";

describe("ArticlesHome", () => {
    it("Given_TheArticlesPage_When_Rendered_Then_TheArticlesHeadingIsShown", () => {
        render(<ArticlesHome/>);

        expect(screen.getByText("Articles")).toBeInTheDocument();
    });

    it("Given_TheArticlesPage_When_Rendered_Then_AnArticleCardIsShown", () => {
        render(<ArticlesHome/>);

        expect(screen.getByText("Test Title")).toBeInTheDocument();
    });
});
