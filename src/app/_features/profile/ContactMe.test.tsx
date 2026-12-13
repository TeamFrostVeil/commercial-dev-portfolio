import React from "react";
import {render, screen} from "@testing-library/react";
import ContactMe from "./ContactMe";
import type {IContactInfo} from "@/app/_models/user";

jest.mock("./ContactMe/ContactMeStandardView", () => ({__esModule: true, default: () => <p>standard view</p>}));
jest.mock("./ContactMe/ContactMeMobileView", () => ({__esModule: true, default: () => <p>mobile view</p>}));

const contactInfo = {email: "someone@example.test", contactBrief: "", socials: []} as IContactInfo;

describe("ContactMe", () => {
    it("Given_ContactInfo_When_Rendered_Then_TheSectionIsTitledContact", () => {
        render(<ContactMe contactInfo={contactInfo}/>);

        expect(screen.getByText("Contact")).toBeInTheDocument();
    });

    it("Given_ContactInfo_When_Rendered_Then_TheStandardViewIsShown", () => {
        render(<ContactMe contactInfo={contactInfo}/>);

        expect(screen.getByText("standard view")).toBeInTheDocument();
    });

    it("Given_ContactInfo_When_Rendered_Then_TheMobileViewIsShown", () => {
        render(<ContactMe contactInfo={contactInfo}/>);

        expect(screen.getByText("mobile view")).toBeInTheDocument();
    });
});
