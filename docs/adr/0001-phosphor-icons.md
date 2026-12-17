# 0001 Use Phosphor Icons

Status: Accepted
Date: 2026-12-17

## Context

The header, footer and popups need icons. `docs/rules/` left the choice open: `lucide-react` or custom SVGs from Figma. The Figma Iconography page shows that the design itself is drawn with Phosphor Icons.

## Decision

Use `@phosphor-icons/react` (2.1.x, MIT, supports React >= 16.8). Import icons one by one so only the used ones reach the bundle.

Shapes that are not icons of that set (the logo, the flags) are custom SVG components.

## Alternatives

- `lucide-react`: different shapes and no brand logos (social networks, stores), so it would not match the design.
- SVGs exported from Figma: exact, but every icon has to be exported and maintained by hand.

## Consequences

- Same icon shapes as the design, including the social network and store logos.
- One more runtime dependency. The package is large on disk (about 33 MB) but that does not affect the bundle.
