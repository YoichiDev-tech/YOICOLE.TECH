# Platform Architecture — First Release

## Objective

Keep the first YOICOLE.TECH website simple, maintainable and quick to deploy.

## Initial architecture

- React application built with Vite.
- JavaScript modules.
- Bootstrap 5 CSS, custom brand styles and CSS custom properties. Bootstrap is loaded before the project styles, and shared Bootstrap theme values use the project tokens.
- CSS custom properties for design tokens.
- A pathname-to-page map in `src/App.jsx` for the current small set of static pages. Native links perform full page navigations; `vercel.json` rewrites requests to `index.html` for direct visits and refreshes. A routing library is not currently justified.
- Static content stored in the application initially.
- Vercel deployment.

## Backend and database

The first marketing website does not require an Express backend or Supabase database by default.

Add backend functionality only when a defined requirement exists, such as:
- Persisting and managing enquiries.
- A private content or project management interface.
- Authenticated client access.
- Data-backed application functionality.

Before adding those features, define the data, access rules, retention, validation, failure states and security boundaries.

## Contact journey and future enquiry handling

The current contact route provides project and Founding Partner email links. They open a pre-addressed `mailto:` message in the visitor's configured email application; WhatsApp is optional and hidden until configured. The site cannot confirm delivery, capture an enquiry if the visitor has no mail app, show submission status, or provide a central enquiry record. No contact form, API, backend or database exists.

Before a future form or managed submission service is selected, define:

- Required fields and a clear purpose for each field; collect only what is needed to respond and assess fit.
- A delivery path to an actively monitored inbox or enquiry queue, with an owner and a practical response process.
- Input validation, spam controls, accessible success and failure states, retry behaviour, and a fallback contact route.
- Privacy notice, lawful basis and consent needs where applicable, access controls, retention/deletion rules, and the provider's data handling and location.
- Operational ownership, service availability, failure alerts, and a manual recovery path for lost or delayed submissions.

An initial implementation can compare a managed form service with a small server endpoint once these requirements and the owner's learning scope are agreed. Do not imply that a message was received until a submission service can confirm it. If custom server-side handling is chosen later, keep credentials server-side and document validation, spam protection, monitoring and recovery. No provider, API or database is selected in this issue.

## Future data requirements

If enquiry records are stored, define a minimal record such as contact name, reply address, organisation (optional), enquiry category, message, submitted timestamp, status and follow-up owner. Avoid collecting sensitive data. Decide who can access records, how consent and privacy requests are handled, how long records are kept, and how deletion and backups work. A database is not required merely to send an enquiry email; choose persistence only if the workflow needs a shared, searchable record or reliable status tracking.

## Future client work

Each client project receives its own architecture decision. The platform stack is a preference, not a reason to replace a client's existing technology without justification.
