# Components

## Principles

Components should represent repeated interface responsibilities. Do not split every HTML element into a component. Keep the first release simple and extract components when reuse or clarity justifies it.

## First-release component inventory

| Component | Responsibility |
|---|---|
| `SiteHeader` | Brand, primary navigation and mobile menu trigger |
| `SiteFooter` | Secondary navigation, contact and legal links |
| `Container` | Consistent page width and horizontal gutters |
| `SectionHeading` | Consistent section title, optional eyebrow and intro |
| `Button` / `ButtonLink` | Consistent action styles and link semantics |
| `ServiceCard` | Service title, short explanation and relevant link |
| `ProjectCard` | Genuine portfolio item with type label |
| `ProcessStep` | One step in the engagement process |
| `ContactCTA` | Reusable contact prompt |
| `PageIntro` | Introductory heading and copy for internal pages |
| `FormField` | Label, control, help text and validation message if a form exists |

## Component expectations

- Use semantic HTML.
- Prefer links for navigation and buttons for actions.
- Provide visible keyboard focus.
- Ensure labels are associated with form controls.
- Avoid clickable `div` elements.
- Keep component props small and meaningful.
- Do not create a component solely to wrap one element unless it adds a clear responsibility.
- Keep content separate from layout where that improves reuse.

## Project-specific components

Client projects may require their own component inventory. Do not add client-specific components to the main platform unless they are genuinely part of the platform.
