import React from "react";
import {render, screen} from "@testing-library/react";
import Home from "./page";

jest.mock("../../data/user", () => ({user: {profile: {name: "Pat Example"}, projects: []}}));
jest.mock("@/app/_features/profile/ProfileMain", () => ({
    __esModule: true,
    default: ({profileMain}: { profileMain: { profile: { name: string } } }) => <p>profile of {profileMain.profile.name}</p>,
}));

describe("Home page", () => {
    it("Given_TheUserData_When_Rendered_Then_TheProfileMainGetsIt", () => {
        render(<Home/>);

        expect(screen.getByText("profile of Pat Example")).toBeInTheDocument();
    });
});
