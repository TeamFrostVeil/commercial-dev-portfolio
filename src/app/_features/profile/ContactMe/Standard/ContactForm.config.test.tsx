import React from "react";
import {fireEvent, render, screen, waitFor} from "@testing-library/react";
import ContactForm from "./ContactForm";
import {siteConfig} from "@/site.config";

jest.mock("@/site.config", () => {
    const {siteConfig: actual} = jest.requireActual("@/site.config");
    return {
        siteConfig: {
            ...actual,
            sections: {...actual.sections},
            resume: {...actual.resume},
            copy: {...actual.copy, availability: {...actual.copy.availability}},
            contactForm: {...actual.contactForm},
            navigation: actual.navigation.map((item: object) => ({...item})),
        },
    };
});

const submitValidForm = async () => {
    fireEvent.change(screen.getByLabelText("Name"), {target: {name: "name", value: "Test User"}});
    fireEvent.change(screen.getByLabelText("Email"), {target: {name: "email", value: "test@example.com"}});
    fireEvent.change(screen.getByLabelText("Message"), {target: {name: "message", value: "A message long enough."}});
    fireEvent.click(screen.getByRole("button", {name: "Send message"}));
    await waitFor(() => expect(global.fetch).toHaveBeenCalled());
};

describe("ContactForm endpoint", () => {
    beforeEach(() => {
        siteConfig.contactForm.endpoint = "https://api.web3forms.com/submit";
        global.fetch = jest.fn().mockResolvedValue({json: async () => ({success: true})});
        process.env.NEXT_PUBLIC_CONTACT_FORM_EMAIL_KEY = "test-key";
    });

    afterEach(() => {
        delete process.env.NEXT_PUBLIC_CONTACT_FORM_EMAIL_KEY;
    });

    it("Given_DefaultConfig_When_Submitted_Then_PostsToTheConfigEndpoint", async () => {
        render(<ContactForm/>);
        await submitValidForm();

        expect(jest.mocked(global.fetch).mock.calls[0][0]).toBe("https://api.web3forms.com/submit");
    });

    it("Given_CustomEndpoint_When_Submitted_Then_PostsToThatEndpoint", async () => {
        siteConfig.contactForm.endpoint = "https://forms.example.test/submit";

        render(<ContactForm/>);
        await submitValidForm();

        expect(jest.mocked(global.fetch).mock.calls[0][0]).toBe("https://forms.example.test/submit");
    });

    it("Given_AKeyInEnv_When_Submitted_Then_TheKeyIsReadFromEnv", async () => {
        render(<ContactForm/>);
        await submitValidForm();

        const body = JSON.parse(String(jest.mocked(global.fetch).mock.calls[0][1]?.body));
        expect(body.access_key).toBe("test-key");
    });
});
