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
| Styling | CSS + Bootstrap | Bootstrap utilities/components where useful; custom CSS for the brand |
| UI tokens | CSS custom properties | Single source for visual values |
| Routing | React Router | Add if multi-page client-side routing is needed |
| Backend | Node.js + Express | Use when server-side behaviour is required |
| API style | HTTP / REST | Use clear resource-oriented endpoints where suitable |
| Database | Supabase / PostgreSQL | Use when persistent relational data is needed |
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

React is part of the selected platform stack. Node.js and Express are the backend direction. Supabase/PostgreSQL is the preferred database direction when a database is actually needed.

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
