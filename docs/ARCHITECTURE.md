# Architecture

- Static front end (HTML/CSS/vanilla JS, no framework, no build step) → fast and works on any Hostinger plan.
- `js/api.js` is the only place that touches data. Today: `data/*.json` + browser storage (demo accounts, cart, demo orders). Replace its functions with calls to a server API when the backend is chosen. Views do not change.
- Backend choice (waiting for the Hostinger plan type): PHP + MySQL (all plans) or Node + MySQL (Business/Cloud and above). Draft schema: `db/schema.sql`.
- Payments and shipping: NOT connected. Checkout shows a placeholder where the provider's hosted payment page will be linked. Card data is never handled by this code.
- Security notes for the real backend: hash passwords server-side (argon2/bcrypt), HTTPS only, CSRF protection, rate-limit login, validate everything server-side, DB user with minimal permissions.
- Motion: CSS transforms/opacity only, IntersectionObserver for reveals, everything disabled under `prefers-reduced-motion`.
