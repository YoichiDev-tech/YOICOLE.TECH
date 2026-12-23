# State Management and UI States

## First-release approach

Use local React state for small, local interactions. Do not introduce a global state library or backend state layer until a real requirement exists.

## Required interface states

### Navigation
- Desktop navigation visible.
- Mobile navigation closed.
- Mobile navigation open.
- Navigation closes after selecting a route.
- Keyboard focus remains usable.

### Contact interaction
If using a contact form:
- Idle.
- Invalid input.
- Submitting.
- Success.
- Submission failure.
- Clear feedback without losing user input unnecessarily.

If using a mail link instead:
- Ensure the destination is correct.
- Provide a visible fallback contact method.
- Do not display a false “message sent” confirmation.

### General content
- Missing portfolio content: hide the section or explain that selected work is being prepared; do not insert fabricated examples.
- External link: identify it clearly where appropriate.
- Unknown route: show a useful not-found page with a route back home.

## Future backend states

For future authenticated or data-backed applications, define states per operation:
- Initial / idle.
- Loading.
- Success with data.
- Empty result.
- Validation error.
- Permission error.
- Network or server failure.
- Retry or recovery path.

## State rules

- Do not represent a failed request as success.
- Disable duplicate submissions while a request is in progress.
- Keep errors understandable and actionable.
- Do not expose stack traces, tokens or internal implementation details to users.
- Make loading and disabled states visually distinct.
