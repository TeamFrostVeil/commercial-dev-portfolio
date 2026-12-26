"use client";

import React, {useRef, useState} from "react";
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
            <a href={`mailto:${email.trim()}`} className="underline break-all">{email.trim()}</a>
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
    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const messageRef = useRef<HTMLTextAreaElement>(null);

    // Centralized Tailwind styles
    const styles = {
        container: "w-full md:w-7/12 min-w-0",
        innerWrapper: "w-full min-w-0",

        // Status Messages
        successMessage:
            "w-full min-w-0 rounded-md p-4 mb-6 text-left text-sm sm:text-base break-words " +
            "bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 " +
            "text-emerald-900 dark:text-emerald-100",
        errorMessage:
            "w-full min-w-0 rounded-md p-4 mb-6 text-left text-sm sm:text-base break-words " +
            "bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-700 " +
            "text-red-900 dark:text-red-100",

        // Form Field Shared Styles
        label: "block text-sm font-medium text-primary text-left",
        inputBase:
            "mt-1 block w-full min-w-0 rounded-md px-3 py-2.5 bg-page text-primary " +
            "placeholder:text-muted border focus:outline-none " +
            "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-page focus-visible:border-accent transition-colors",
        inputValid: "border-border/70",
        inputInvalid: "border-red-600 dark:border-red-400",
        errorText: "mt-1 text-sm text-red-700 dark:text-red-300 text-left",

        // Submit Section
        submitWrapper: "mt-6 w-full",
        submitButton:
            "inline-flex items-center justify-center min-h-[44px] w-full sm:w-auto px-6 py-2.5 " +
            "bg-accent hover:bg-accent-hover text-on-accent border border-accent rounded-md " +
            "text-base font-medium transition-colors focus:outline-none focus-visible:ring-2 " +
            "focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-page disabled:opacity-60",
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

    /** Moves keyboard focus to the first field (in form order) that failed validation. */
    const focusFirstInvalid = (errors: Partial<Record<keyof ContactFormData, unknown>>) => {
        if (errors.name) nameRef.current?.focus();
        else if (errors.email) emailRef.current?.focus();
        else if (errors.message) messageRef.current?.focus();
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const errors = await formik.validateForm();
        if (errors.name || errors.email || errors.message) {
            await formik.setTouched({...formik.touched, name: true, email: true, message: true}, false);
            focusFirstInvalid(errors);
            return;
        }
        await formik.submitForm();
    };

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

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <p id="form-instructions" className="sr-only">
                        {siteConfig.copy.contactFormLabels.instructions}
                    </p>

                    {/* Name Field */}
                    <div>
                        <label htmlFor="name" className={styles.label}>
                            {siteConfig.copy.contactFormLabels.name}
                        </label>
                        <input
                            ref={nameRef}
                            id="name"
                            name="name"
                            type="text"
                            className={getInputClasses("name")}
                            value={formik.values.name}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            disabled={formik.isSubmitting}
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
                            ref={emailRef}
                            id="email"
                            name="email"
                            type="email"
                            className={getInputClasses("email")}
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            disabled={formik.isSubmitting}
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
                            ref={messageRef}
                            id="message"
                            name="message"
                            rows={4}
                            className={getInputClasses("message")}
                            value={formik.values.message}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            disabled={formik.isSubmitting}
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
