# Vorantir Intelligence V2

## Development

Run `npm ci`, then `npm run dev`. The landing page and its inquiry API run at
http://localhost:3000. `npm run build` checks TypeScript and builds the website.

## Inquiry delivery

The form posts to `/api/inquiry`. The server validates the fields, rejects
cross-origin browser requests and honeypot submissions, limits request size, and
sends a plain-text email through Resend to **hello@vorantir.com**. The visitor's
email is the Reply-To. The API returns success only after Resend accepts the
message. Acceptance is not a delivery receipt; check delivery events in Resend.

1. Verify your sending domain in Resend and create a sending API key.
2. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` and
   `INQUIRY_FROM_EMAIL`. The sender must use your verified domain. Restart the dev
   server after changing these values. Keep the key out of source control.
3. On Vercel, deploy this repository's root using the Vite preset, `npm run build`
   and output directory `dist`. The root `api/inquiry.js` is a Node.js function.
   Set both server environment variables on the V2 project's relevant deployment
   environments, then redeploy. Do not rewrite `/api/*` to `index.html`.

Without provider configuration, the API returns an unavailable response and the
form keeps the visitor's input. It never reports success for an unsent inquiry.
Neither the browser bundle nor application logs receive the API key. Visitor
input is sent as plain text, and retries use an idempotency key to avoid duplicates.

The honeypot and origin check provide basic filtering, not a distributed rate
limit. A hosting firewall rule for `/api/inquiry` can provide additional limits.
No database or inquiry archive is created by this implementation.

Provider documentation: [Resend send-email API](https://resend.com/docs/api-reference/emails/send-email),
[Vercel Node.js functions](https://vercel.com/docs/functions/runtimes/node-js).

## Verification

- `npm run check:form` tests server validation, provider failures, safe retries,
  and browser submission behavior using mocked delivery; it sends no real email.
- `npm run check:browser` checks responsive layout and navigation in Chrome.
- `npm run check:scroll` checks pinned scenes and reversible scroll animations.

Browser checks expect the dev server running and Google Chrome installed.
