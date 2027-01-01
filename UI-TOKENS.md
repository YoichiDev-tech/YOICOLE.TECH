# UI Tokens — Initial Direction

## Design intent

The visual identity should feel considered, technical and independent. It should not look like a generic SaaS template or a loud digital agency. Use strong typography, deliberate spacing, restrained colour and clear content hierarchy.

These are initial v1 tokens. They should be implemented as CSS custom properties and adjusted only through a deliberate design decision.

## Colour

| Token | Value | Use |
|---|---|---|
| `--yc-color-ink` | `#111820` | Primary text and dark surfaces |
| `--yc-color-paper` | `#F5F6F2` | Main page background |
| `--yc-color-surface` | `#FFFFFF` | Cards and raised surfaces |
| `--yc-color-muted` | `#68727D` | Secondary text |
| `--yc-color-line` | `#DCE1DC` | Borders and dividers |
| `--yc-color-accent` | `#B8E35A` | Primary accent and key actions |
| `--yc-color-accent-ink` | `#17200D` | Text on accent surfaces |
| `--yc-color-dark-surface` | `#19232D` | Dark sections |
| `--yc-color-success` | `#247A52` | Success feedback |
| `--yc-color-danger` | `#B33A3A` | Error feedback |
| `--yc-color-warning` | `#946200` | Warning feedback |

Do not use the accent for large areas or every button. Maintain readable contrast, especially for small text.

## Typography

Use a restrained sans-serif system stack initially to avoid unnecessary font loading:

- Display / headings: `Inter, ui-sans-serif, system-ui, sans-serif` if a licensed/available Inter font is added; otherwise system sans-serif.
- Body: `Inter, ui-sans-serif, system-ui, sans-serif`.
- Code / technical labels: `ui-monospace, SFMono-Regular, Menlo, monospace`.

Suggested scale:
- Display: clamp(2.75rem, 7vw, 5.5rem)
- H1: clamp(2.4rem, 5vw, 4.5rem)
- H2: clamp(1.8rem, 3.5vw, 3rem)
- H3: 1.25rem–1.5rem
- Body: 1rem–1.125rem
- Small: 0.875rem
- Eyebrow / metadata: 0.75rem–0.8125rem

Use sentence case. Avoid oversized headings on mobile.

## Spacing

Use a 4px base scale:

`4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 120`

Prefer consistent section spacing over arbitrary per-element margins.

## Layout

- Content max width: `1200px`.
- Reading width: `680px`–`760px`.
- Page gutter: `20px` mobile, `32px` tablet, `48px` desktop.
- Section vertical spacing: `72px` mobile, `96px` desktop as a starting point.
- Card radius: `12px`.
- Button radius: `6px`.
- Border width: `1px`.

## Breakpoints

Use Bootstrap's default breakpoints where they suit the content:
- `sm`: 576px
- `md`: 768px
- `lg`: 992px
- `xl`: 1200px
- `xxl`: 1400px

Existing component-specific breakpoints may differ when the layout needs it.

Design mobile-first; breakpoints should be introduced when content or layout needs them, not applied mechanically.

## Motion

- Keep transitions short and functional, generally 150–220ms.
- Respect `prefers-reduced-motion`.
- Avoid scroll hijacking, excessive parallax and motion that delays access to content.

## Implementation rule

Define shared design values once in `src/styles/variables.css`. Components should consume tokens rather than hard-code repeated colours, spacing or radii. The same file maps Bootstrap body, primary, border and link variables to the brand tokens so framework utilities follow the existing palette.
