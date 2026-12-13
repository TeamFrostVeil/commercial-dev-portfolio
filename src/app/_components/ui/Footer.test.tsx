import React from "react";
import {render, screen} from "@testing-library/react";
import Footer from "./Footer";
import {faGithub, faLinkedin} from "@fortawesome/free-brands-svg-icons";
import type {IUserData} from "@/app/_models/user";

const profileMain = {
    profile: {name: "Pat Example"},
    contactInfo: {
        socials: [
            {id: "1", name: "GitHub", url: "https://github.com/example", icon: faGithub},
            {id: "2", name: "LinkedIn", url: "https://linkedin.com/in/example", icon: faLinkedin},
        ],
    },
} as unknown as IUserData;

describe("Footer", () => {
    it("Given_AProfile_When_Rendered_Then_TheFooterLandmarkIsShown", () => {
        render(<Footer profileMain={profileMain}/>);

        expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    });

    it("Given_AProfile_When_Rendered_Then_TheCopyrightShowsTheProfileName", () => {
        render(<Footer profileMain={profileMain}/>);

        expect(screen.getByText(/Pat Example/)).toBeInTheDocument();
    });

    it("Given_TwoSocials_When_Rendered_Then_TwoSocialLinksAreShown", () => {
        render(<Footer profileMain={profileMain}/>);

        expect(screen.getAllByRole("link")).toHaveLength(2);
    });
});
