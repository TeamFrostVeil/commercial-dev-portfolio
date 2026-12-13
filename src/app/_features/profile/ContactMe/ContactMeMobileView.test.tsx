import React from "react";
import {render, screen} from "@testing-library/react";
import ContactMeMobileView from "./ContactMeMobileView";
import {faGithub} from "@fortawesome/free-brands-svg-icons";
import type {IContactInfo} from "@/app/_models/user";

const contactInfo: IContactInfo = {
    email: "someone@example.test",
    contactBrief: "Brief",
    socials: [{id: "1", name: "GitHub", url: "https://github.com/example", icon: faGithub}],
};

describe("ContactMeMobileView", () => {
    it("Given_AnEmail_When_Rendered_Then_ThePingMeLinkIsAMailtoLink", () => {
        render(<ContactMeMobileView contactInfo={contactInfo}/>);

        expect(screen.getByRole("link", {name: "Ping Me"})).toHaveAttribute("href", "mailto:someone@example.test");
    });

    it("Given_OneSocial_When_Rendered_Then_ItsLinkUsesItsUrl", () => {
        render(<ContactMeMobileView contactInfo={contactInfo}/>);

        expect(screen.getByRole("link", {name: ""})).toHaveAttribute("href", "https://github.com/example");
    });
});
