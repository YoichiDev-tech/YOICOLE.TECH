# Technology Stack

## Purpose

This document records the working technology direction for YOICOLE.TECH. It is not a requirement to use every technology in every project. Client requirements, existing systems, delivery risk and maintainability take priority.

## Platform stack

| Area | Chosen direction | Status / use |
|---|---|---|
| Language | JavaScript | Primary language |
| Frontend | React | Use for the interactive platform UI |
| Build tooling | Vite | Development and production builds |
| Markup | HTML | Platform structure |
| Styling | Bootstrap 5 + custom CSS | Bootstrap CSS baseline and utilities, themed through project tokens; custom brand styles remain in `src/styles/globals.css` |
| UI tokens | CSS custom properties | Single source for visual values |
| Routing | Small pathname map in React | Current static pages use `src/App.jsx`; native links and a Vercel rewrite support navigation, direct visits and refreshes |
| Backend | None in the platform | Assess a server or managed service only for a defined requirement; no backend framework is selected for this site |
| API style | Project-dependent | Select a suitable interface only when a defined backend requirement exists |
| Database | Project-dependent | Assess storage only when persistent records are required; no database is used by this platform |
| Version control | Git + GitHub | Source history and collaboration |
| Frontend deployment | Vercel initially | Default deployment for the first platform release |
| Alternative platform | Cloudflare Pages / Workers | Evaluate for static hosting, edge/server functions, DNS and project fit |

## Technology status

Use these labels in project documentation:

- **In use:** already used in the current project.
- **Previously used:** has been used before, but may need refreshing.
- **Learning:** currently being learned or practised.
- **Planned:** selected as a direction but not yet implemented.
- **Project-dependent:** only introduced when a specific requirement justifies it.

React, Vite, JavaScript, Bootstrap 5 CSS and custom CSS are in use in this platform. Bootstrap's stylesheet is imported before the project token and brand styles in `src/main.jsx`; the token stylesheet maps the Bootstrap body, primary, border and link values to the site palette. React Router is not a dependency. Node.js/Express and Supabase/PostgreSQL are options to assess for future, data-backed work, not decisions to implement in this platform.

## Current platform implementation

- Runtime dependencies: React and React DOM.
- Build and development: Vite with the React plugin.
- CSS: Bootstrap 5 stylesheet, project styles and CSS custom properties. No Bootstrap JavaScript is loaded because the current navigation and interactions are implemented in React.
- Pages: `src/App.jsx` selects a page from `window.location.pathname`. The current page set is small and mostly static, so the map is sufficient. Reconsider a routing library if nested layouts, route parameters, in-app transitions or route-level loading become real requirements.
- Contact: `mailto:` links open the visitor's email application. WhatsApp is hidden unless a number is configured. The site does not receive, validate or persist enquiries.

## Project selection rules

1. Do not force this stack onto a client's existing system.
2. Inspect the client's current platform, hosting, integrations and constraints before proposing a solution.
3. Prefer the smallest reliable architecture that meets the agreed requirements.
4. Do not add a database to a static information website without a concrete data requirement.
5. Do not expose secrets in frontend code, source control, screenshots or public documentation.
6. Treat authentication, payments, personal data and third-party integrations as separate requirements that need explicit design and testing.
7. Record unfamiliar technologies and the learning required before committing to delivery.

## Deployment

### Initial default: Vercel

Use Vercel for the first React/Vite platform deployment unless a concrete constraint makes another host a better fit. Confirm build command, output directory, environment variables, domain configuration and SPA fallback behaviour before launch.

### Cloudflare

Cloudflare is a candidate, not an automatic second deployment target. Evaluate:

- Pages for static frontend hosting.
- Workers for server-side or edge functionality.
- DNS and domain management.
- Runtime compatibility for any Node-oriented backend dependency.
- Database and storage connectivity, secrets, logging and operational requirements.

Do not split the frontend and backend across providers unless the separation has a clear benefit. Avoid introducing two deployment systems merely for experimentation during the first release.

## Not assumed

No technology is mandatory simply because it appears in this document. React, Express, Supabase and Cloudflare features must be used only where their capabilities are understood well enough for the project and its risks.
