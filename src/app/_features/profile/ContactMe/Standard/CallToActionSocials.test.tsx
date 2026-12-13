import React from "react";
import {render, screen} from "@testing-library/react";
import CallToActionSocials from "./CallToActionSocials";
import {faGithub, faLinkedin} from "@fortawesome/free-brands-svg-icons";
import type {IContactInfo} from "@/app/_models/user";

const contactInfo: IContactInfo = {
    email: "someone@example.test",
    contactBrief: "Brief",
    socials: [
        {id: "1", name: "GitHub", url: "https://github.com/example", icon: faGithub},
        {id: "2", name: "LinkedIn", url: "https://linkedin.com/in/example", icon: faLinkedin},
    ],
};

describe("CallToActionSocials", () => {
    it("Given_ContactInfo_When_Rendered_Then_TheReplyTimeIsShown", () => {
        render(<CallToActionSocials contactInfo={contactInfo}/>);

        expect(screen.getByText("Replies in 24h")).toBeInTheDocument();
    });

    it("Given_TwoSocials_When_Rendered_Then_TwoLinksAreShown", () => {
        render(<CallToActionSocials contactInfo={contactInfo}/>);

        expect(screen.getAllByRole("link")).toHaveLength(2);
    });

    it("Given_ASocial_When_Rendered_Then_TheLinkUsesItsUrl", () => {
        render(<CallToActionSocials contactInfo={contactInfo}/>);

        expect(screen.getByRole("link", {name: /GitHub/})).toHaveAttribute("href", "https://github.com/example");
    });
});
