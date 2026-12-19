import React from "react";
import {act, fireEvent, render, screen} from "@testing-library/react";
import ContactForm from "./ContactForm";
import {siteConfig} from "@/site.config";
import {user} from "../../../../../../data/user";

jest.mock("@/site.config", () => {
    const {siteConfig: actual} = jest.requireActual("@/site.config");
    return {
        siteConfig: {
            ...actual,
            copy: {...actual.copy},
            contactForm: {...actual.contactForm},
        },
    };
});

const KEY_NAME = "NEXT_PUBLIC_CONTACT_FORM_EMAIL_KEY";
const TEST_KEY = "test-access-key";
const SUCCESS_RESPONSE = {ok: true, json: async () => ({success: true})};

const field = (label: string) => screen.getByLabelText(label);
const honeypot = (container: HTMLElement) => container.querySelector<HTMLInputElement>('input[name="botcheck"]')!;
const sendButton = (name = "Send Message") => screen.getByRole("button", {name});

const fillForm = (name = "Test User", email = "test@example.com", message = "A message long enough.") => {
    fireEvent.change(field("Name"), {target: {name: "name", value: name}});
    fireEvent.change(field("Email"), {target: {name: "email", value: email}});
    fireEvent.change(field("Message"), {target: {name: "message", value: message}});
};

const typeAndBlur = (label: string, name: string, value: string) => {
    fireEvent.change(field(label), {target: {name, value}});
    fireEvent.blur(field(label));
};

const submit = () => fireEvent.click(sendButton());

const SUCCESS_TEXT = "Thank you! Your message has been sent successfully.";
const FAILURE_TEXT = "Failed to send message. Please try again later.";
const waitForSuccess = () => screen.findByText(SUCCESS_TEXT);

const DEFAULT_COPY = {...jest.requireActual("@/site.config").siteConfig.copy};

const postedBody = () => JSON.parse(String(jest.mocked(global.fetch).mock.calls[0][1]?.body));

describe("ContactForm", () => {
    beforeEach(() => {
        siteConfig.contactForm.endpoint = "https://api.web3forms.com/submit";
        Object.assign(siteConfig.copy, DEFAULT_COPY);
        process.env[KEY_NAME] = TEST_KEY;
        global.fetch = jest.fn().mockResolvedValue(SUCCESS_RESPONSE);
    });

    afterEach(() => {
        delete process.env[KEY_NAME];
        jest.useRealTimers();
    });

    describe("validation", () => {
        it("Given_ANameOfOneCharacter_When_Blurred_Then_ShowsTheMinimumLengthError", async () => {
            render(<ContactForm/>);
            typeAndBlur("Name", "name", "a");

            expect(await screen.findByText("Name must be at least 2 characters")).toBeInTheDocument();
        });

        it("Given_AnEmptyName_When_Blurred_Then_ShowsTheRequiredError", async () => {
            render(<ContactForm/>);
            fireEvent.blur(field("Name"));

            expect(await screen.findByText("Name is required")).toBeInTheDocument();
        });

        it("Given_AnInvalidEmail_When_Blurred_Then_ShowsTheFormatError", async () => {
            render(<ContactForm/>);
            typeAndBlur("Email", "email", "not-an-email");

            expect(await screen.findByText("Invalid email address")).toBeInTheDocument();
        });

        it("Given_AnEmptyEmail_When_Blurred_Then_ShowsTheRequiredError", async () => {
            render(<ContactForm/>);
            fireEvent.blur(field("Email"));

            expect(await screen.findByText("Email is required")).toBeInTheDocument();
        });

        it("Given_AMessageUnderTenCharacters_When_Blurred_Then_ShowsTheMinimumLengthError", async () => {
            render(<ContactForm/>);
            typeAndBlur("Message", "message", "too short");

            expect(await screen.findByText("Message must be at least 10 characters")).toBeInTheDocument();
        });

        it("Given_AnEmptyMessage_When_Blurred_Then_ShowsTheRequiredError", async () => {
            render(<ContactForm/>);
            fireEvent.blur(field("Message"));

            expect(await screen.findByText("Message is required")).toBeInTheDocument();
        });

        it("Given_AnEmptyForm_When_Submitted_Then_TheApiIsNotCalled", async () => {
            render(<ContactForm/>);
            submit();
            await screen.findByText("Name is required");

            expect(global.fetch).not.toHaveBeenCalled();
        });

        it("Given_AnInvalidName_When_Blurred_Then_TheFieldIsMarkedInvalid", async () => {
            render(<ContactForm/>);
            typeAndBlur("Name", "name", "a");
            await screen.findByText("Name must be at least 2 characters");

            expect(field("Name")).toHaveAttribute("aria-invalid", "true");
        });

        it("Given_AnInvalidName_When_Blurred_Then_TheFieldIsDescribedByItsError", async () => {
            render(<ContactForm/>);
            typeAndBlur("Name", "name", "a");
            await screen.findByText("Name must be at least 2 characters");

            expect(field("Name")).toHaveAttribute("aria-describedby", "name-error");
        });

        it("Given_AnInvalidName_When_Blurred_Then_TheErrorIsAnAlert", async () => {
            render(<ContactForm/>);
            typeAndBlur("Name", "name", "a");

            expect(await screen.findByRole("alert")).toHaveTextContent("Name must be at least 2 characters");
        });
    });

    describe("copy from the site config", () => {
        it("Given_CustomValidationCopy_When_TheNameIsBlurredEmpty_Then_ShowsIt", async () => {
            siteConfig.copy.contactFormValidation = {...DEFAULT_COPY.contactFormValidation, nameRequired: "Tell me your name"};
            render(<ContactForm/>);
            fireEvent.blur(field("Name"));

            expect(await screen.findByText("Tell me your name")).toBeInTheDocument();
        });

        it("Given_CustomSuccessCopy_When_Submitted_Then_ShowsIt", async () => {
            siteConfig.copy.contactFormSuccess = "Sent!";
            render(<ContactForm/>);
            fillForm();
            submit();

            expect(await screen.findByText("Sent!")).toBeInTheDocument();
        });

        it("Given_CustomFailureCopy_When_TheNetworkFails_Then_ShowsIt", async () => {
            siteConfig.copy.contactFormFailure = "Nope.";
            global.fetch = jest.fn().mockRejectedValue(new Error("offline"));
            render(<ContactForm/>);
            fillForm();
            submit();

            expect(await screen.findByText("Nope.")).toBeInTheDocument();
        });
    });

    describe("successful submit", () => {
        it("Given_ValidInput_When_Submitted_Then_ShowsTheSuccessMessage", async () => {
            render(<ContactForm/>);
            fillForm();
            submit();

            expect(await screen.findByText(SUCCESS_TEXT)).toBeInTheDocument();
        });

        it("Given_ValidInput_When_Submitted_Then_TheFormIsReset", async () => {
            render(<ContactForm/>);
            fillForm();
            submit();
            await screen.findByText(SUCCESS_TEXT);

            expect(field("Name")).toHaveValue("");
        });

        it("Given_ASuccessMessage_When_FiveSecondsPass_Then_TheMessageIsHidden", async () => {
            jest.useFakeTimers();
            render(<ContactForm/>);
            fillForm();
            submit();
            await screen.findByText(SUCCESS_TEXT);
            act(() => {
                jest.advanceTimersByTime(5000);
            });

            expect(screen.queryByText(SUCCESS_TEXT)).not.toBeInTheDocument();
        });

        it("Given_ValidInput_When_Submitted_Then_FetchIsCalledOnce", async () => {
            render(<ContactForm/>);
            fillForm();
            submit();
            await waitForSuccess();

            expect(global.fetch).toHaveBeenCalledTimes(1);
        });
    });

    describe("failed submit", () => {
        it("Given_TheApiRejectsWithAMessage_When_Submitted_Then_ShowsThatMessage", async () => {
            global.fetch = jest.fn().mockResolvedValue({ok: true, json: async () => ({success: false, message: "Rejected"})});
            render(<ContactForm/>);
            fillForm();
            submit();

            expect(await screen.findByText("Rejected")).toBeInTheDocument();
        });

        it("Given_TheApiRejectsWithoutAMessage_When_Submitted_Then_ShowsTheFailureMessage", async () => {
            global.fetch = jest.fn().mockResolvedValue({ok: true, json: async () => ({success: false})});
            render(<ContactForm/>);
            fillForm();
            submit();

            expect(await screen.findByText(FAILURE_TEXT)).toBeInTheDocument();
        });

        it("Given_TheApiRejectsWithABlankMessage_When_Submitted_Then_ShowsTheFailureMessage", async () => {
            global.fetch = jest.fn().mockResolvedValue({ok: true, json: async () => ({success: false, message: "  "})});
            render(<ContactForm/>);
            fillForm();
            submit();

            expect(await screen.findByText(FAILURE_TEXT)).toBeInTheDocument();
        });

        it("Given_AFailedSubmit_When_ALaterSubmitSucceeds_Then_TheErrorIsCleared", async () => {
            global.fetch = jest.fn()
                .mockRejectedValueOnce(new Error("offline"))
                .mockResolvedValueOnce(SUCCESS_RESPONSE);
            render(<ContactForm/>);
            fillForm();
            submit();
            await screen.findByText(FAILURE_TEXT);
            submit();
            await waitForSuccess();

            expect(screen.queryByText(FAILURE_TEXT)).not.toBeInTheDocument();
        });

        it("Given_ASuccessMessage_When_ALaterSubmitFailsAndFiveSecondsPass_Then_TheErrorStays", async () => {
            jest.useFakeTimers();
            global.fetch = jest.fn()
                .mockResolvedValueOnce(SUCCESS_RESPONSE)
                .mockRejectedValueOnce(new Error("offline"));
            render(<ContactForm/>);
            fillForm();
            submit();
            await waitForSuccess();
            fillForm();
            submit();
            await screen.findByText(FAILURE_TEXT);
            act(() => {
                jest.advanceTimersByTime(5000);
            });

            expect(screen.getByText(FAILURE_TEXT)).toBeInTheDocument();
        });

        it("Given_ANetworkError_When_Submitted_Then_ShowsTheFailureMessage", async () => {
            global.fetch = jest.fn().mockRejectedValue(new Error("offline"));
            render(<ContactForm/>);
            fillForm();
            submit();

            expect(await screen.findByText(FAILURE_TEXT)).toBeInTheDocument();
        });

        it("Given_AFailedSubmit_When_Finished_Then_TheEnteredTextIsKept", async () => {
            global.fetch = jest.fn().mockRejectedValue(new Error("offline"));
            render(<ContactForm/>);
            fillForm("Kept Name");
            submit();
            await screen.findByText(FAILURE_TEXT);

            expect(field("Name")).toHaveValue("Kept Name");
        });
    });

    describe("request body", () => {
        const submitAndRead = async () => {
            fillForm("Test User", "test@example.com", "A message long enough.");
            submit();
            await waitForSuccess();
            return postedBody();
        };

        it("Given_ConfiguredEndpoint_When_Submitted_Then_PostsToThatEndpoint", async () => {
            siteConfig.contactForm.endpoint = "https://forms.example.test/submit";
            render(<ContactForm/>);
            await submitAndRead();

            expect(jest.mocked(global.fetch).mock.calls[0][0]).toBe("https://forms.example.test/submit");
        });

        it("Given_ValidInput_When_Submitted_Then_UsesThePostMethod", async () => {
            render(<ContactForm/>);
            await submitAndRead();

            expect(jest.mocked(global.fetch).mock.calls[0][1]?.method).toBe("POST");
        });

        it("Given_AKeyInEnv_When_Submitted_Then_BodyHasTheAccessKey", async () => {
            render(<ContactForm/>);

            expect((await submitAndRead()).access_key).toBe(TEST_KEY);
        });

        it("Given_ValidInput_When_Submitted_Then_BodyHasTheName", async () => {
            render(<ContactForm/>);

            expect((await submitAndRead()).name).toBe("Test User");
        });

        it("Given_ValidInput_When_Submitted_Then_BodyHasTheEmail", async () => {
            render(<ContactForm/>);

            expect((await submitAndRead()).email).toBe("test@example.com");
        });

        it("Given_ValidInput_When_Submitted_Then_BodyHasTheMessage", async () => {
            render(<ContactForm/>);

            expect((await submitAndRead()).message).toBe("A message long enough.");
        });

        it("Given_ValidInput_When_Submitted_Then_BodyHasTheSubject", async () => {
            render(<ContactForm/>);

            expect((await submitAndRead()).subject).toBe("New message from Test User");
        });

        it("Given_ValidInput_When_Submitted_Then_BodyHasTheSenderName", async () => {
            render(<ContactForm/>);

            expect((await submitAndRead()).from_name).toBe("Test User");
        });

        it("Given_AnUntouchedHoneypot_When_Submitted_Then_BotcheckIsFalse", async () => {
            render(<ContactForm/>);

            expect((await submitAndRead()).botcheck).toBe(false);
        });
    });

    describe("honeypot", () => {
        it("Given_TheHoneypot_When_TextIsEntered_Then_ItIsBoundToFormState", async () => {
            const {container} = render(<ContactForm/>);
            await act(async () => {
                fireEvent.change(honeypot(container), {target: {name: "botcheck", value: "spam"}});
            });

            expect(honeypot(container)).toHaveValue("spam");
        });

        it("Given_AFilledHoneypot_When_Submitted_Then_BotcheckIsTrue", async () => {
            const {container} = render(<ContactForm/>);
            fillForm();
            fireEvent.change(honeypot(container), {target: {name: "botcheck", value: "spam"}});
            submit();
            await waitForSuccess();

            expect(postedBody().botcheck).toBe(true);
        });

        it("Given_TheHoneypot_When_Rendered_Then_ItIsHiddenFromAssistiveTech", () => {
            const {container} = render(<ContactForm/>);

            expect(honeypot(container)).toHaveAttribute("aria-hidden", "true");
        });

        it("Given_TheHoneypot_When_Rendered_Then_ItIsOutOfTheTabOrder", () => {
            const {container} = render(<ContactForm/>);

            expect(honeypot(container)).toHaveAttribute("tabindex", "-1");
        });
    });

    describe("unset key", () => {
        const notConfiguredText = "The contact form isn't set up yet. Email me at " + user.contactInfo.email + ".";

        it("Given_NoKey_When_Submitted_Then_TheApiIsNotCalled", async () => {
            delete process.env[KEY_NAME];
            render(<ContactForm/>);
            fillForm();
            submit();
            await screen.findByRole("alert");

            expect(global.fetch).not.toHaveBeenCalled();
        });

        it("Given_NoKey_When_Submitted_Then_ShowsTheNotConfiguredError", async () => {
            delete process.env[KEY_NAME];
            render(<ContactForm/>);
            fillForm();
            submit();
            const alert = await screen.findByRole("alert");

            expect(alert).toHaveTextContent(notConfiguredText);
        });

        it("Given_AnEmptyKey_When_Submitted_Then_ShowsTheNotConfiguredError", async () => {
            process.env[KEY_NAME] = "";
            render(<ContactForm/>);
            fillForm();
            submit();

            const alert = await screen.findByRole("alert");

            expect(alert).toHaveTextContent(notConfiguredText);
        });

        it("Given_AWhitespaceKey_When_Submitted_Then_TheApiIsNotCalled", async () => {
            process.env[KEY_NAME] = "   ";
            render(<ContactForm/>);
            fillForm();
            submit();
            await screen.findByRole("alert");

            expect(global.fetch).not.toHaveBeenCalled();
        });

        it("Given_NoKey_When_Submitted_Then_TheErrorContainsTheEmailLink", async () => {
            delete process.env[KEY_NAME];
            render(<ContactForm/>);
            fillForm();
            submit();
            const alert = await screen.findByRole("alert");

            expect(alert.querySelector("a")).toHaveTextContent(user.contactInfo.email);
        });

        it("Given_NoKey_When_Submitted_Then_TheEmailLinkIsAMailtoLink", async () => {
            delete process.env[KEY_NAME];
            render(<ContactForm/>);
            fillForm();
            submit();
            const alert = await screen.findByRole("alert");

            expect(alert.querySelector("a")).toHaveAttribute("href", "mailto:" + user.contactInfo.email);
        });

        it("Given_CustomNotConfiguredCopy_When_Submitted_Then_ShowsIt", async () => {
            delete process.env[KEY_NAME];
            siteConfig.copy.contactFormNotConfigured = "Form is off.";
            render(<ContactForm/>);
            fillForm();
            submit();

            expect(await screen.findByText("Form is off.")).toBeInTheDocument();
        });

    });


    describe("non-2xx responses", () => {
        const RAW_TEXT = "Raw provider failure text";

        const submitWith = (response: unknown) => {
            global.fetch = jest.fn().mockResolvedValue(response);
            render(<ContactForm/>);
            fillForm("Kept Name", "kept@example.com", "A kept message long enough.");
            submit();
        };

        const nonJsonBody = jest.fn(async () => {
            throw new SyntaxError("Unexpected token < in JSON");
        });

        const cases: [string, unknown][] = [
            ["JsonBody", {ok: false, status: 400, json: async () => ({success: false, message: RAW_TEXT})}],
            ["HtmlBody", {ok: false, status: 502, json: nonJsonBody, text: async () => "<html>" + RAW_TEXT + "</html>"}],
            ["EmptyBody", {ok: false, status: 500, json: nonJsonBody, text: async () => ""}],
        ];

        it.each(cases)("Given_ANon2xxResponseWith%s_When_Submitted_Then_ShowsTheFailureMessage", async (_kind, response) => {
            submitWith(response);

            expect(await screen.findByText(FAILURE_TEXT)).toBeInTheDocument();
        });

        it.each(cases)("Given_ANon2xxResponseWith%s_When_Submitted_Then_TheRawBodyIsNotShown", async (_kind, response) => {
            submitWith(response);
            await screen.findByText(FAILURE_TEXT);

            expect(document.body).not.toHaveTextContent(RAW_TEXT);
        });

        it.each(cases)("Given_ANon2xxResponseWith%s_When_Submitted_Then_TheEnteredTextIsKept", async (_kind, response) => {
            submitWith(response);
            await screen.findByText(FAILURE_TEXT);

            expect([field("Name"), field("Email"), field("Message")].map((input) => (input as HTMLInputElement).value))
                .toEqual(["Kept Name", "kept@example.com", "A kept message long enough."]);
        });

        it("Given_ANon2xxJsonResponse_When_Submitted_Then_TheBodyIsNotRead", async () => {
            const json = jest.fn(async () => ({success: false, message: RAW_TEXT}));
            submitWith({ok: false, status: 400, json});
            await screen.findByText(FAILURE_TEXT);

            expect(json).not.toHaveBeenCalled();
        });

        it("Given_ANon2xxResponse_When_ALaterSubmitSucceeds_Then_TheErrorIsCleared", async () => {
            global.fetch = jest.fn()
                .mockResolvedValueOnce({ok: false, status: 500, json: async () => ({})})
                .mockResolvedValueOnce(SUCCESS_RESPONSE);
            render(<ContactForm/>);
            fillForm();
            submit();
            await screen.findByText(FAILURE_TEXT);
            submit();
            await waitForSuccess();

            expect(screen.queryByText(FAILURE_TEXT)).not.toBeInTheDocument();
        });
    });

    describe("2xx responses with an unreadable body", () => {
        it("Given_A2xxResponseWithANonJsonBody_When_Submitted_Then_ShowsTheFailureMessage", async () => {
            global.fetch = jest.fn().mockResolvedValue({
                ok: true,
                json: async () => {
                    throw new SyntaxError("Unexpected token < in JSON");
                },
            });
            render(<ContactForm/>);
            fillForm();
            submit();

            expect(await screen.findByText(FAILURE_TEXT)).toBeInTheDocument();
        });

        it("Given_A2xxResponseWithANullBody_When_Submitted_Then_ShowsTheFailureMessage", async () => {
            global.fetch = jest.fn().mockResolvedValue({ok: true, json: async () => null});
            render(<ContactForm/>);
            fillForm();
            submit();

            expect(await screen.findByText(FAILURE_TEXT)).toBeInTheDocument();
        });
    });

    describe("rejection messages", () => {
        const rejectWith = (message: unknown) => {
            global.fetch = jest.fn().mockResolvedValue({ok: true, json: async () => ({success: false, message})});
            render(<ContactForm/>);
            fillForm("Kept Name", "kept@example.com", "A kept message long enough.");
            submit();
        };

        const EXACTLY_200 = "a".repeat(200);

        const shown: [string, string, string][] = [
            ["AValidMessage", "Try again tomorrow", "Try again tomorrow"],
            ["AMessageWithSurroundingWhitespace", "  Try again tomorrow \n", "Try again tomorrow"],
            ["AnExactly200CharacterMessage", EXACTLY_200, EXACTLY_200],
            ["A200CharacterMessageWithWhitespace", "  " + EXACTLY_200 + "  ", EXACTLY_200],
        ];

        it.each(shown)("Given_ARejectionWith%s_When_Submitted_Then_ShowsTheTrimmedMessage", async (_kind, message, expected) => {
            rejectWith(message);

            expect(await screen.findByRole("alert")).toHaveTextContent(expected);
        });

        it("Given_ARejectionWithSurroundingWhitespace_When_Submitted_Then_TheWhitespaceIsTrimmed", async () => {
            rejectWith("  Try again tomorrow  ");
            const alert = await screen.findByRole("alert");

            expect(alert.textContent).toBe("Try again tomorrow");
        });

        it("Given_ARejectionWithHtmlMarkup_When_Submitted_Then_TheMarkupIsShownAsPlainText", async () => {
            rejectWith("<b>Blocked</b><img src=x>");
            const alert = await screen.findByRole("alert");

            expect(alert.textContent).toBe("<b>Blocked</b><img src=x>");
        });

        it("Given_ARejectionWithHtmlMarkup_When_Submitted_Then_NoElementsAreInjected", async () => {
            rejectWith("<b>Blocked</b><img src=x>");
            const alert = await screen.findByRole("alert");

            expect(alert.children).toHaveLength(0);
        });

        const fallback: [string, unknown][] = [
            ["AnEmptyMessage", ""],
            ["AWhitespaceOnlyMessage", "   \t\n "],
            ["ANullMessage", null],
            ["ANumberMessage", 42],
            ["AnObjectMessage", {text: "Rejected"}],
            ["AnArrayMessage", ["Rejected"]],
            ["ABooleanMessage", true],
            ["A201CharacterMessage", "a".repeat(201)],
            ["A3000CharacterMessage", "a".repeat(3000)],
        ];

        it.each(fallback)("Given_ARejectionWith%s_When_Submitted_Then_ShowsTheFailureMessage", async (_kind, message) => {
            rejectWith(message);

            expect(await screen.findByText(FAILURE_TEXT)).toBeInTheDocument();
        });

        it.each(fallback)("Given_ARejectionWith%s_When_Submitted_Then_TheEnteredTextIsKept", async (_kind, message) => {
            rejectWith(message);
            await screen.findByRole("alert");

            expect([field("Name"), field("Email"), field("Message")].map((input) => (input as HTMLInputElement).value))
                .toEqual(["Kept Name", "kept@example.com", "A kept message long enough."]);
        });

        it("Given_ARejection_When_ALaterSubmitSucceeds_Then_TheErrorIsCleared", async () => {
            global.fetch = jest.fn()
                .mockResolvedValueOnce({ok: true, json: async () => ({success: false, message: "Rejected"})})
                .mockResolvedValueOnce(SUCCESS_RESPONSE);
            render(<ContactForm/>);
            fillForm();
            submit();
            await screen.findByText("Rejected");
            submit();
            await waitForSuccess();

            expect(screen.queryByText("Rejected")).not.toBeInTheDocument();
        });

        it("Given_ARejection_When_Submitted_Then_TheErrorIsAnAlert", async () => {
            rejectWith("Rejected");

            expect(await screen.findByRole("alert")).toHaveTextContent("Rejected");
        });
    });

    describe("labels from the site config", () => {
        it("Given_TheDefaultLabels_When_Rendered_Then_TheRegionIsNamedContactForm", () => {
            render(<ContactForm/>);

            expect(screen.getByRole("region", {name: "Contact form"})).toBeInTheDocument();
        });

        it("Given_TheDefaultLabels_When_Rendered_Then_TheInstructionsMatchTheCurrentSite", () => {
            const {container} = render(<ContactForm/>);

            expect(container.querySelector("#form-instructions")).toHaveTextContent(
                "Complete the form below to send a message. All fields are required.",
            );
        });

        it.each([["Name"], ["Email"], ["Message"]])(
            "Given_TheDefaultLabels_When_Rendered_Then_The%sFieldHasItsLabel",
            (label) => {
                render(<ContactForm/>);

                expect(field(label)).toBeInTheDocument();
            },
        );

        it("Given_CustomLabels_When_Rendered_Then_TheRegionUsesTheCustomName", () => {
            siteConfig.copy.contactFormLabels = {...DEFAULT_COPY.contactFormLabels, formAriaLabel: "Write to me"};
            render(<ContactForm/>);

            expect(screen.getByRole("region", {name: "Write to me"})).toBeInTheDocument();
        });

        it("Given_CustomLabels_When_Rendered_Then_TheNameFieldUsesTheCustomLabel", () => {
            siteConfig.copy.contactFormLabels = {...DEFAULT_COPY.contactFormLabels, name: "Your name"};
            render(<ContactForm/>);

            expect(field("Your name")).toBeInTheDocument();
        });

        it("Given_CustomLabels_When_Rendered_Then_TheSubmitButtonUsesTheCustomText", () => {
            siteConfig.copy.contactFormLabels = {...DEFAULT_COPY.contactFormLabels, submit: "Send it"};
            render(<ContactForm/>);

            expect(sendButton("Send it")).toBeInTheDocument();
        });

        it("Given_CustomLabels_When_ASubmitIsInFlight_Then_TheButtonUsesTheCustomSubmittingText", async () => {
            siteConfig.copy.contactFormLabels = {...DEFAULT_COPY.contactFormLabels, submitting: "Working..."};
            global.fetch = jest.fn().mockReturnValue(new Promise(() => undefined));
            render(<ContactForm/>);
            fillForm();
            submit();

            expect(await screen.findByRole("button", {name: "Working..."})).toBeDisabled();
        });
    });

    describe("submit button", () => {
        it("Given_TheIdleForm_When_Rendered_Then_TheAccessibleNameIsSendMessage", () => {
            render(<ContactForm/>);

            expect(sendButton("Send Message")).toBeEnabled();
        });

        it("Given_ASubmitInFlight_When_Sending_Then_TheAccessibleNameIsSending", async () => {
            global.fetch = jest.fn().mockReturnValue(new Promise(() => undefined));
            render(<ContactForm/>);
            fillForm();
            submit();

            expect(await screen.findByRole("button", {name: "Sending..."})).toBeDisabled();
        });
    });

    describe("focus and disabled state", () => {
        const pendingFetch = () => {
            let resolve: (value: unknown) => void = () => undefined;
            global.fetch = jest.fn().mockImplementation(() => new Promise((r) => {
                resolve = r;
            }));
            return (value: unknown) => resolve(value);
        };

        it("Given_AnEmptyForm_When_Submitted_Then_FocusMovesToTheNameField", async () => {
            render(<ContactForm/>);
            submit();

            await screen.findByText(siteConfig.copy.contactFormValidation.nameRequired);
            expect(field("Name")).toHaveFocus();
        });

        it("Given_AValidNameAndAnEmptyEmail_When_Submitted_Then_FocusMovesToTheEmailField", async () => {
            render(<ContactForm/>);
            fillForm("Test User", "", "");
            submit();

            await screen.findByText(siteConfig.copy.contactFormValidation.emailRequired);
            expect(field("Email")).toHaveFocus();
        });

        it("Given_OnlyTheMessageIsInvalid_When_Submitted_Then_FocusMovesToTheMessageField", async () => {
            render(<ContactForm/>);
            fillForm("Test User", "test@example.com", "short");
            submit();

            await screen.findByText(siteConfig.copy.contactFormValidation.messageTooShort);
            expect(field("Message")).toHaveFocus();
        });

        it("Given_AnEmptyForm_When_Submitted_Then_TheApiIsNotCalledAfterTheFocusMove", async () => {
            render(<ContactForm/>);
            submit();

            await screen.findByText(siteConfig.copy.contactFormValidation.nameRequired);
            expect(global.fetch).not.toHaveBeenCalled();
        });

        it.each(["Name", "Email", "Message"])(
            "Given_AValidForm_When_ASubmitIsInFlight_Then_The%sFieldIsDisabled",
            async (label) => {
                const finish = pendingFetch();
                render(<ContactForm/>);
                fillForm();
                submit();

                await screen.findByRole("button", {name: "Sending..."});
                expect(field(label)).toBeDisabled();
                await act(async () => finish(SUCCESS_RESPONSE));
            },
        );

        it.each(["Name", "Email", "Message"])(
            "Given_ASubmitInFlight_When_ItSucceeds_Then_The%sFieldIsEnabledAgain",
            async (label) => {
                const finish = pendingFetch();
                render(<ContactForm/>);
                fillForm();
                submit();
                await screen.findByRole("button", {name: "Sending..."});
                await act(async () => finish(SUCCESS_RESPONSE));

                await waitForSuccess();
                expect(field(label)).toBeEnabled();
            },
        );

        it.each(["Name", "Email", "Message"])(
            "Given_ASubmitInFlight_When_ItFails_Then_The%sFieldIsEnabledAgain",
            async (label) => {
                const finish = pendingFetch();
                render(<ContactForm/>);
                fillForm();
                submit();
                await screen.findByRole("button", {name: "Sending..."});
                await act(async () => finish({ok: false, status: 500, json: async () => ({})}));

                await screen.findByText(FAILURE_TEXT);
                expect(field(label)).toBeEnabled();
            },
        );
    });
});
