# Components

## Principles

Components should represent repeated interface responsibilities. Do not split every HTML element into a component. Keep the first release simple and extract components when reuse or clarity justifies it.

## Current shared component inventory

| Component | Responsibility |
|---|---|
| `SiteHeader` | Brand, primary navigation and mobile menu trigger |
| `SiteFooter` | Secondary navigation and legal links |
| `Container` | Consistent page width and horizontal gutters |
| `SectionHeading` | Consistent section title, optional eyebrow and intro |
| `Button` | Consistent action styles and link semantics |
| `InfoPage` | Shared shell and content layout for information pages |
| `HeroSection`, `ServicesSection`, `WorkSection`, `ProcessSection`, `AboutSection`, `ContactSection`, `FoundingPartnersSection` | Home page sections with focused presentation responsibilities |
| `ServiceRequestDemo` | Interactive fictional workflow demonstration; no real service request is submitted or stored |

## Component expectations

- Use semantic HTML.
- Prefer links for navigation and buttons for actions.
- Provide visible keyboard focus.
- If a form is introduced later, ensure labels are associated with controls and validation feedback is accessible.
- Avoid clickable `div` elements.
- Keep component props small and meaningful.
- Do not create a component solely to wrap one element unless it adds a clear responsibility.
- Keep content separate from layout where that improves reuse.

## Project-specific components

Client projects may require their own component inventory. Do not add client-specific components to the main platform unless they are genuinely part of the platform.
