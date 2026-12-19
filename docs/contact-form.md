# Contact form

The desktop contact form (`src/app/_features/profile/ContactMe/Standard/ContactForm.tsx`) sends messages through [Web3Forms](https://web3forms.com). It is the only provider the template supports today.

## What you need

- **A Web3Forms access key.** Create one on the Web3Forms site (https://web3forms.com) with the email address that should receive the messages. **Each buyer uses their own key.** Do not reuse someone else's key, because messages are delivered to the address the key was created for.
- **The environment variable `NEXT_PUBLIC_CONTACT_FORM_EMAIL_KEY`**, set to that key.

## Where to set the key

- **Local development:** put it in `.env.local` (git-ignored):

  ```
  NEXT_PUBLIC_CONTACT_FORM_EMAIL_KEY=<your Web3Forms access key>
  ```

- **Production:** add the same variable in your hosting provider's environment settings, then redeploy. The `NEXT_PUBLIC_` prefix means the value is built into the page and sent from the visitor's browser, so changing it needs a new build.

Never commit a real key to the repository.

## What the form does

- Validates name (at least 2 characters), email (valid format) and message (at least 10 characters) before sending. The messages shown for each problem are in `copy.contactFormValidation` in `src/site.config.ts`.
- If the visitor submits with invalid fields, keyboard focus moves to the first invalid field (name, then email, then message). While a submission is being sent, the name, email and message fields are disabled, and they are enabled again when the send succeeds or fails.
- Posts `access_key`, `name`, `email`, `message`, `subject`, `from_name` and `botcheck` as JSON to the endpoint in `src/site.config.ts` (`contactForm.endpoint`).
- **Spam trap:** the form has a hidden field that real visitors never see. It is sent to Web3Forms as `botcheck`, a boolean: `false` when the field is empty and `true` when it is filled in. According to the Web3Forms docs, a submission with this field filled in is flagged as spam. This has not been verified against the live service. If Web3Forms does not accept the submission, the form shows the result message described below.
- **Result messages:** a successful send shows `copy.contactFormSuccess`. If the request fails (for example, the network is down), the form shows `copy.contactFormFailure`. If Web3Forms answers that it did not accept the submission, the form shows the message Web3Forms sent back, trimmed, as plain text. If that message is missing, not text, empty or only spaces, or longer than 200 characters, the form shows `copy.contactFormFailure` instead. If Web3Forms answers with an error status (anything other than a successful 2xx reply), or with a reply that is not valid JSON, the form shows `copy.contactFormFailure` and never shows the provider's raw reply. The form keeps what the visitor typed after an error, and an old error is replaced by the next result.
- **Missing key:** if the variable is unset or empty, the form does not call the API. It shows the "not configured" message from `copy.contactFormNotConfigured` in `src/site.config.ts`. The `{email}` placeholder in that message is replaced by the address in `contactInfo.email` (`data/user.ts`), shown as a `mailto:` link.

## Settings in `src/site.config.ts`

| Setting | Purpose |
|---|---|
| `contactForm.endpoint` | The Web3Forms submit URL. |
| `copy.contactFormSuccess` | The message shown after a successful send. |
| `copy.contactFormFailure` | The message shown when sending fails. |
| `copy.contactFormLabels` | The form's labels and text: region name, screen-reader instructions, Name/Email/Message labels, and the Send Message / Sending... button text. |
| `copy.contactFormValidation` | The six field messages (name, email and message: required, too short or invalid). |
| `copy.contactFormNotConfigured` | The message shown when the key is missing. `{email}` is replaced by the contact email link. |
| `sections.contact` | Turn the whole Contact section off. |
