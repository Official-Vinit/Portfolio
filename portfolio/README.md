# Vinit Kumar Gupta Portfolio

## Run locally

1. Install dependencies with `npm install`.
2. Copy `env.example` to `.env` and fill in your SMTP and contact email settings. Keep `.env` private; it is ignored by Git.
3. Start the Vite site and Express API together with `npm run dev`.

The contact form sends messages through the Express API using `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO_EMAIL`, and optional `CONTACT_FROM_EMAIL`. `PORT` selects the local API port (defaults to `5000`).

For production, set these variables in the hosting provider. The static site must be served alongside the `/api/contact` handler, or be deployed on a platform that supports the included `api/contact.js` function.
