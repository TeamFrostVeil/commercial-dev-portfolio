import React from "react";
import {render, screen} from "@testing-library/react";
import Home from "./page";
import {user} from "../../data/user";

describe("Home page", () => {
    it("Given_TheUserData_When_Rendered_Then_TheProfileNameIsThePageHeading", () => {
        render(<Home/>);

        expect(screen.getByRole("heading", {level: 1, name: user.profile.name})).toBeInTheDocument();
    });

    it("Given_TheHomePage_When_Rendered_Then_TheContentIsInsideTheMainLandmark", () => {
        render(<Home/>);

        expect(screen.getByRole("main")).toContainElement(
            screen.getByRole("heading", {level: 1, name: user.profile.name}),
        );
    });
});
