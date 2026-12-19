import React from "react";
import {render, screen} from "@testing-library/react";
import ContactMe from "./ContactMe";
import type {IContactInfo} from "@/app/_models/user";
import {faGithub} from "@fortawesome/free-brands-svg-icons";

const contactInfo: IContactInfo = {
    email: "someone@example.test",
    contactBrief: "Reach out anytime.",
    socials: [{id: "gh", name: "GitHub", url: "https://github.com/example", icon: faGithub}],
};

describe("ContactMe", () => {
    it("Given_ContactInfo_When_Rendered_Then_RendersSingleContactFormRegion", () => {
        render(<ContactMe contactInfo={contactInfo}/>);

        expect(screen.getAllByRole("region", {name: /contact form/i})).toHaveLength(1);
    });

    it("Given_ContactInfo_When_Rendered_Then_DisplaysContactBrief", () => {
        render(<ContactMe contactInfo={contactInfo}/>);

        expect(screen.getByText("Reach out anytime.")).toBeInTheDocument();
    });

    it("Given_ContactInfo_When_Rendered_Then_DisplaysSocialLinksOnce", () => {
        render(<ContactMe contactInfo={contactInfo}/>);

        expect(screen.getAllByRole("link", {name: "GitHub"})).toHaveLength(1);
    });
});
