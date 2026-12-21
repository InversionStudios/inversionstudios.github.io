# Quote form

The quote form is in `src/components/OrdersSlides.tsx`, inside
`ClosingCallFooter` (`footer#orders`).

Because the site is static and hosted on GitHub Pages, there is no server to
receive a POST. The browser sends the request directly to FormSubmit's AJAX
endpoint.

## Current endpoint

```ts
const FORM_ENDPOINT =
  import.meta.env.VITE_FORM_ENDPOINT?.trim() ||
  'https://formsubmit.co/ajax/inversionstudios75@gmail.com';
```

The recipient is `inversionstudios75@gmail.com`.

`VITE_FORM_ENDPOINT` is a build-time Vite variable. When set, it replaces the
FormSubmit URL without a code change. Vite only exposes variables prefixed with
`VITE_`, and `.env*` files are gitignored in this repository.

## One-time FormSubmit activation

FormSubmit does not deliver mail to a new address until the inbox owner
activates it.

1. Open the deployed site (or a build that points at the real endpoint).
2. Fill the form with a valid email, choose at least one service, and submit.
3. FormSubmit sends an activation email to `inversionstudios75@gmail.com`.
4. Open that email in the recipient inbox and follow its activation link.
5. Submit the form again and confirm the message arrives.
6. Check spam or the FormSubmit dashboard if the activation mail is missing.

Until step 4 is complete, the request can leave the browser without a delivered
email. Do not describe the form as live before the activation is confirmed.

## Request payload

The form sends JSON:

```json
{
  "_subject": "Quote request: Photography",
  "_template": "table",
  "_captcha": "false",
  "_replyto": "client@example.com",
  "_honey": "",
  "Email": "client@example.com",
  "Services": "Photography, 3D scanning",
  "Quantity / Scope": "1 property",
  "Property address & details": "123 Main St"
}
```

FormSubmit fields beginning with `_` configure delivery. `_replyto` makes the
studio able to reply directly to the client. `_honey` is a honeypot: real users
leave it empty.

## Client-side behavior

- Email is checked with a simple address pattern.
- At least one service is required.
- Validation focuses the first invalid field.
- While sending, the fieldset and submit button are disabled.
- Success replaces the form with a summary and an option to send another.
- Failure keeps the form and offers a `mailto:` fallback with the entered
  details.
- A live status line announces sending, success and errors to screen readers.

The service choices are native checkboxes styled as chips, so keyboard and
assistive technology use standard checkbox behavior.

## Changing the recipient

If the studio address changes:

1. Update the fallback endpoint in `OrdersSlides.tsx`.
2. Update the visible `mailto:` links in `OrdersSlides.tsx`, `Footer.tsx` and
   `HeroTitleSlide.tsx`.
3. Update the contact address in `README.md`.
4. Activate FormSubmit for the new inbox.
5. Submit a test message and confirm delivery.

If you only need a temporary endpoint, set `VITE_FORM_ENDPOINT` in the build
environment instead. For GitHub Actions, add it as a repository variable and
pass it to the build step's `env:` block.

## Testing the form

```bash
bun run dev
```

Test these cases:

- Empty email and no service: both errors show.
- Invalid email: email error shows and the field is focused.
- Valid email but no service: service error shows.
- Valid email and service: request is sent; success state appears after a
  successful response.
- Network failure: error alert and mail link appear.
- Keyboard only: every service is reachable and toggled with Space.
- Dark mode: labels, borders, errors and the status line remain legible.

Do not commit API keys or private FormSubmit credentials. The endpoint itself
is public by design.
