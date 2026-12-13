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

- Validates name (at least 2 characters), email (valid format) and message (at least 10 characters) before sending.
- Posts `access_key`, `name`, `email`, `message`, `subject`, `from_name` and `botcheck` as JSON to the endpoint in `src/site.config.ts` (`contactForm.endpoint`).
- **Spam trap:** the form has a hidden field that real visitors never see. It is sent to Web3Forms as `botcheck`. According to the Web3Forms docs, a submission with this field filled in is flagged as spam. This has not been verified against the live service. If the submission fails, the form shows the generic "failed to send" message.
- **Missing key:** if the variable is unset or empty, the form does not call the API. It shows the "not configured" message from `copy.contactFormNotConfigured` in `src/site.config.ts`. The `{email}` placeholder in that message is replaced by the address in `contactInfo.email` (`data/user.ts`), shown as a `mailto:` link.

## Settings in `src/site.config.ts`

| Setting | Purpose |
|---|---|
| `contactForm.endpoint` | The Web3Forms submit URL. |
| `copy.contactFormNotConfigured` | The message shown when the key is missing. `{email}` is replaced by the contact email link. |
| `sections.contact` | Turn the whole Contact section off. |
