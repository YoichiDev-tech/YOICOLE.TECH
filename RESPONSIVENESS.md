# Responsiveness and Mobile-First Design

## Principle

Design the smallest viewport first, then expand the layout when the content needs more room. Mobile is not a reduced desktop layout; navigation, content order, touch targets and reading flow must be considered independently.

## Baseline

- Start at 320px viewport width.
- Use Bootstrap's 576px, 768px, 992px, 1200px and 1400px breakpoints where appropriate. Existing component-specific breakpoints may differ when needed.
- Avoid fixed widths for main content.
- Use fluid images with intrinsic aspect ratios.
- Prevent horizontal page overflow.
- Keep text readable without requiring zoom.

## Navigation

- Use a compact mobile menu.
- Make the menu trigger keyboard accessible and expose its expanded state.
- Ensure the menu does not cover important content without a clear way to close it.
- Keep primary contact access easy to find.

## Layout

- Stack multi-column sections on narrow screens.
- Reduce section padding on mobile.
- Keep cards readable and avoid tiny multi-column card grids.
- Do not rely on hover to reveal essential content.
- Keep CTA buttons large enough for touch interaction.

## Media and typography

- Use responsive image sizing and appropriate crop behaviour.
- Avoid text embedded in images for essential content.
- Use fluid heading sizes with sensible maximums.
- Keep line length comfortable on larger screens.

## Verification

Test at minimum:
- 320px and 375px mobile widths.
- 768px tablet width.
- 1024px laptop/tablet landscape.
- 1440px desktop width.

Check:
- Navigation and menus.
- Text wrapping and heading overflow.
- Cards and grids.
- Buttons and form controls.
- Images and media.
- Footer.
- Keyboard navigation and visible focus.
- Reduced-motion preference.

Verify the actual rendered result at the listed viewport sizes. Bootstrap is available for responsive utilities, while existing custom layouts continue to use project-specific CSS.
