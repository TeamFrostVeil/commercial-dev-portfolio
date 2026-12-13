import React from "react";
import {render, screen} from "@testing-library/react";
import ContactMeStandardView from "./ContactMeStandardView";
import type {IContactInfo} from "@/app/_models/user";

jest.mock("@/app/_features/profile/ContactMe/Standard/CallToActionContainer", () => ({
    __esModule: true,
    default: ({contactInfo}: { contactInfo: IContactInfo }) => <p>call to action for {contactInfo.email}</p>,
}));
jest.mock("@/app/_features/profile/ContactMe/Standard/ContactForm", () => ({
    __esModule: true,
    default: () => <p>contact form</p>,
}));

const contactInfo = {email: "someone@example.test", contactBrief: "", socials: []} as IContactInfo;

describe("ContactMeStandardView", () => {
    it("Given_ContactInfo_When_Rendered_Then_TheCallToActionGetsTheContactInfo", () => {
        render(<ContactMeStandardView contactInfo={contactInfo}/>);

        expect(screen.getByText("call to action for someone@example.test")).toBeInTheDocument();
    });

    it("Given_ContactInfo_When_Rendered_Then_TheContactFormIsShown", () => {
        render(<ContactMeStandardView contactInfo={contactInfo}/>);

        expect(screen.getByText("contact form")).toBeInTheDocument();
    });
});
