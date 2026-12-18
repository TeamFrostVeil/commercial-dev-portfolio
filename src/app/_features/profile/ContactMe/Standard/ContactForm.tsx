"use client";

import React, {useState} from "react";
import {useFormik} from "formik";
import * as Yup from "yup";
import {siteConfig} from "@/site.config";
import {user} from "../../../../../../data/user";

interface ContactFormData {
    name: string;
    email: string;
    message: string;
    botcheck: string;
}

/** Placeholder in copy.contactFormNotConfigured that is replaced by the email link. */
const EMAIL_PLACEHOLDER = "{email}";

/** The not-configured message, with the address shown as a mailto link. */
const NotConfiguredMessage: React.FC<{template: string; email: string}> = ({template, email}) => {
    const [before, after] = template.split(EMAIL_PLACEHOLDER);
    if (after === undefined) {
        return <>{template}</>;
    }
    return (
        <>
            {before}
            <a href={"mailto:" + email} className="underline">{email}</a>
            {after}
        </>
    );
};

/** What the form is showing: nothing, a success note, or one of the error notes. */
type SubmissionState =
    | {status: "idle"}
    | {status: "success"}
    | {status: "notConfigured"}
    | {status: "error"; message: string};

const IDLE: SubmissionState = {status: "idle"};

/** Read when the form is submitted, so a missing key is reported instead of posted as undefined. */
const readAccessKey = (): string =>
    (process.env.NEXT_PUBLIC_CONTACT_FORM_EMAIL_KEY ?? "").trim();

/** Longest provider rejection message shown to the visitor; anything longer falls back to the generic failure copy. */
const MAX_REJECTION_MESSAGE_LENGTH = 200;

/** The provider's reply body, or undefined when it is missing or not valid JSON. */
const readJsonBody = async (response: Response): Promise<unknown> => {
    try {
        return await response.json();
    } catch {
        return undefined;
    }
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === "object" && value !== null;

/**
 * The message the provider sent back for a rejected submission, trimmed, when it is a
 * non-empty string of at most MAX_REJECTION_MESSAGE_LENGTH characters. Otherwise the generic failure copy.
 */
const rejectionMessage = (data: unknown): string => {
    const message = isRecord(data) ? data.message : undefined;
    if (typeof message !== "string") {
        return siteConfig.copy.contactFormFailure;
    }
    const trimmed = message.trim();
    return trimmed.length > 0 && trimmed.length <= MAX_REJECTION_MESSAGE_LENGTH
        ? trimmed
        : siteConfig.copy.contactFormFailure;
};

const buildValidationSchema = () => {
    const messages = siteConfig.copy.contactFormValidation;
    return Yup.object({
        name: Yup.string().min(2, messages.nameTooShort).required(messages.nameRequired),
        email: Yup.string().email(messages.emailInvalid).required(messages.emailRequired),
        message: Yup.string().min(10, messages.messageTooShort).required(messages.messageRequired),
    });
};

const ContactForm: React.FC = () => {
    const [submission, setSubmission] = useState<SubmissionState>(IDLE);

    // Centralized Tailwind styles
    const styles = {
        container: "hidden sm:block inline-block w-full min-w-0 p-4",
        innerWrapper: "max-w-3xl mx-auto",

        // Status Messages
        successMessage: "bg-green-100 text-green-700 p-4 mb-6 text-left",
        errorMessage: "bg-red-100 text-red-700 p-4 rounded-md mb-6 text-left break-words",

        // Form Field Shared Styles
        label: "block text-sm font-medium text-text dark:text-text-dark text-left",
        inputBase:
            "mt-1 block w-full px-3 py-2 bg-text-light dark:bg-background-dark text-text dark:text-text-dark " +
            "placeholder:text-primary dark:placeholder:text-border-light border shadow-sm focus:outline-none " +
            "focus:ring-2 focus:ring-primary-dark focus:border-primary-dark " +
            "dark:focus:ring-border-dark dark:focus:border-border-dark transition-colors",
        inputValid: "border-border dark:border-border-light",
        inputInvalid: "border-red-500 dark:border-red-400",
        errorText: "mt-1 text-sm text-red-600 dark:text-red-400",

        // Submit Section
        submitWrapper: "flex flex-col w-1/3 gap-4 mt-6",
        submitButton:
            "bg-secondary hover:bg-primary text-text-dark rounded-md font-medium py-4 px-6 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2",
    };

    const formik = useFormik<ContactFormData>({
        initialValues: {
            name: "",
            email: "",
            message: "",
            botcheck: "",
        },
        validationSchema: buildValidationSchema(),
        onSubmit: async (values, {resetForm}) => {
            const accessKey = readAccessKey();
            if (!accessKey) {
                setSubmission({status: "notConfigured"});
                return;
            }

            try {
                const response = await fetch(siteConfig.contactForm.endpoint, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        access_key: accessKey,
                        name: values.name,
                        email: values.email,
                        message: values.message,
                        subject: `New message from ${values.name}`,
                        from_name: values.name,
                        botcheck: values.botcheck !== "",
                    }),
                });

                // Any non-2xx reply (JSON, HTML, or empty) gets the generic failure copy; its body is never read or shown.
                if (!response.ok) {
                    setSubmission({status: "error", message: siteConfig.copy.contactFormFailure});
                    return;
                }

                const data = await readJsonBody(response);
                if (!isRecord(data)) {
                    setSubmission({status: "error", message: siteConfig.copy.contactFormFailure});
                    return;
                }

                if (data.success) {
                    setSubmission({status: "success"});
                    resetForm();
                    setTimeout(() => setSubmission((current) => (current.status === "success" ? IDLE : current)), 5000);
                } else {
                    setSubmission({status: "error", message: rejectionMessage(data)});
                }
            } catch {
                setSubmission({status: "error", message: siteConfig.copy.contactFormFailure});
            }
        },
    });

    const getInputClasses = (field: keyof ContactFormData) =>
        `${styles.inputBase} ${
            formik.touched[field] && formik.errors[field] ? styles.inputInvalid : styles.inputValid
        }`;

    return (
        <section role="region" aria-label={siteConfig.copy.contactFormLabels.formAriaLabel} id="contact-form" className={styles.container}>
            <div className={styles.innerWrapper}>

                {/* Success / Error Messages */}
                {submission.status === "success" && (
                    <div className={styles.successMessage} role="alert">
                        {siteConfig.copy.contactFormSuccess}
                    </div>
                )}
                {submission.status === "notConfigured" && (
                    <div className={styles.errorMessage} role="alert">
                        <NotConfiguredMessage
                            template={siteConfig.copy.contactFormNotConfigured}
                            email={user.contactInfo.email}
                        />
                    </div>
                )}
                {submission.status === "error" && (
                    <div className={styles.errorMessage} role="alert">
                        {submission.message}
                    </div>
                )}

                <form onSubmit={formik.handleSubmit} className="space-y-6" noValidate>
                    <p id="form-instructions" className="sr-only">
                        {siteConfig.copy.contactFormLabels.instructions}
                    </p>

                    {/* Name Field */}
                    <div>
                        <label htmlFor="name" className={styles.label}>
                            {siteConfig.copy.contactFormLabels.name}
                        </label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            className={getInputClasses("name")}
                            value={formik.values.name}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            aria-required="true"
                            aria-invalid={formik.touched.name && !!formik.errors.name}
                            aria-describedby={formik.touched.name && formik.errors.name ? "name-error" : undefined}
                        />
                        {formik.touched.name && formik.errors.name && (
                            <p id="name-error" className={styles.errorText} role="alert">
                                {formik.errors.name}
                            </p>
                        )}
                    </div>

                    {/* Email Field */}
                    <div>
                        <label htmlFor="email" className={styles.label}>
                            {siteConfig.copy.contactFormLabels.email}
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            className={getInputClasses("email")}
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            aria-required="true"
                            aria-invalid={formik.touched.email && !!formik.errors.email}
                            aria-describedby={formik.touched.email && formik.errors.email ? "email-error" : undefined}
                        />
                        {formik.touched.email && formik.errors.email && (
                            <p id="email-error" className={styles.errorText} role="alert">
                                {formik.errors.email}
                            </p>
                        )}
                    </div>

                    {/* Message Field */}
                    <div>
                        <label htmlFor="message" className={styles.label}>
                            {siteConfig.copy.contactFormLabels.message}
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows={4}
                            className={getInputClasses("message")}
                            value={formik.values.message}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            aria-required="true"
                            aria-invalid={formik.touched.message && !!formik.errors.message}
                            aria-describedby={
                                formik.touched.message && formik.errors.message ? "message-error" : undefined
                            }
                        />
                        {formik.touched.message && formik.errors.message && (
                            <p id="message-error" className={styles.errorText} role="alert">
                                {formik.errors.message}
                            </p>
                        )}
                    </div>

                    {/* Honeypot */}
                    <div className="hidden">
                        <input type="text" name="botcheck" tabIndex={-1} aria-hidden="true" autoComplete="off"
                               value={formik.values.botcheck} onChange={formik.handleChange}/>
                    </div>

                    {/* Submit Section */}
                    <div className={styles.submitWrapper}>
                        <button
                            type="submit"
                            disabled={formik.isSubmitting}
                            className={styles.submitButton}
                        >
                            {formik.isSubmitting ? siteConfig.copy.contactFormLabels.submitting : siteConfig.copy.contactFormLabels.submit}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default ContactForm;