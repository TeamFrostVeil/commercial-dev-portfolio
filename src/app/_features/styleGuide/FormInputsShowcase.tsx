import React from "react";
import StyleGuideSection from "./StyleGuideSection";

// Matches the Contact form field styles so the demo shows the real input look.
const LABEL_CLASS = "block text-sm font-medium text-primary text-left";
const INPUT_BASE_CLASS =
    "mt-1 block w-full min-w-0 rounded-md px-3 py-2.5 bg-page text-primary " +
    "placeholder:text-muted border shadow-sm focus:outline-none " +
    "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-page focus:border-accent transition-colors";
const INPUT_VALID_CLASS = "border-border";
const INPUT_INVALID_CLASS = "border-red-600 dark:border-red-400";
const HELP_CLASS = "mt-1 text-sm text-muted text-left";
const ERROR_CLASS = "mt-1 text-sm text-red-700 dark:text-red-300 text-left";

export const FormInputsShowcase: React.FC = () => (
    <StyleGuideSection
        id="form-inputs"
        title="Form inputs"
        description="Text fields in their default and error states, with the same styles as the Contact form. Each field has a visible label."
    >
        <div className="grid grid-cols-1 gap-6 rounded-lg border border-border/25 bg-surface p-4 sm:grid-cols-2 sm:p-6">
            <div className="min-w-0">
                <label htmlFor="style-guide-name" className={LABEL_CLASS}>
                    Name (default)
                </label>
                <input
                    id="style-guide-name"
                    name="style-guide-name"
                    type="text"
                    defaultValue="Jane Doe"
                    aria-describedby="style-guide-name-help"
                    className={`${INPUT_BASE_CLASS} ${INPUT_VALID_CLASS}`}
                />
                <p id="style-guide-name-help" className={HELP_CLASS}>
                    Default state with a normal border.
                </p>
            </div>
            <div className="min-w-0">
                <label htmlFor="style-guide-email" className={LABEL_CLASS}>
                    Email (error)
                </label>
                <input
                    id="style-guide-email"
                    name="style-guide-email"
                    type="email"
                    defaultValue="jane@"
                    aria-invalid="true"
                    aria-describedby="style-guide-email-error"
                    className={`${INPUT_BASE_CLASS} ${INPUT_INVALID_CLASS}`}
                />
                <p id="style-guide-email-error" className={ERROR_CLASS}>
                    Enter a valid email address.
                </p>
            </div>
            <div className="min-w-0 sm:col-span-2">
                <label htmlFor="style-guide-message" className={LABEL_CLASS}>
                    Message (placeholder)
                </label>
                <textarea
                    id="style-guide-message"
                    name="style-guide-message"
                    rows={3}
                    placeholder="Write a short message"
                    aria-describedby="style-guide-message-help"
                    className={`${INPUT_BASE_CLASS} ${INPUT_VALID_CLASS}`}
                />
                <p id="style-guide-message-help" className={HELP_CLASS}>
                    Placeholder text uses the muted colour.
                </p>
            </div>
        </div>
    </StyleGuideSection>
);

export default FormInputsShowcase;
