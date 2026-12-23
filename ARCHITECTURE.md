# Platform Architecture — First Release

## Objective

Keep the first YOICOLE.TECH website simple, maintainable and quick to deploy.

## Initial architecture

- React application built with Vite.
- JavaScript modules.
- Bootstrap and custom CSS.
- CSS custom properties for design tokens.
- Client-side routing only if multiple routes require it.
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

## Contact route

The initial implementation may use a direct email link or a managed form provider. If a form provider is used, document the provider and data handling. If a custom backend is introduced, keep secrets server-side and add spam protection, validation and clear failure handling.

## Future client work

Each client project receives its own architecture decision. The platform stack is a preference, not a reason to replace a client's existing technology without justification.
