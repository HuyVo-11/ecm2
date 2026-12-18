# Coding style

<!--
Hướng dẫn: file này là chuẩn code mà coder phải theo và reviewer dùng để chấm.
Mỗi rule ngắn, kiểm tra được, và có số để reviewer trích dẫn (vd: "coding-style §3.2").
-->

## 1. General

1.1. Code must pass `npm run lint` (Oxlint, `.oxlintrc.json`), `npm run lint:css` (Stylelint, once installed) and `npm run build` with no errors.
1.2. Language: JavaScript (ES modules) + JSX. No TypeScript.
1.3. No dead code, commented-out code, or leftover `console.log`.
1.4. Names in code are in English and follow the terms in `GLOSSARY.md`.
1.5. Logic that appears in more than one place (formatting, calculations, validation, data mapping, sorting/filtering) is written once and imported: a pure function in `src/utils/`, or a hook in `src/hooks/` when it needs React state or effects. Logic used by only one feature may live in that feature's folder and moves to `src/utils/` / `src/hooks/` as soon as a second place needs it.
1.6. Before writing a helper or hook, search `src/utils/` and `src/hooks/` for one that does the job; reuse or extend it instead of writing a second version.
1.7. `src/utils/` holds pure functions only — no React, no `fetch`, no side effects — one topic per file (`formatPrice.js`, `validation.js`), named exports.
1.8. Work across two collections (matching, joining, lookups, dedupe, diffing) runs in O(M+N): build a `Map` / `Set` keyed by id once, then look items up in it. A lookup inside a loop over another list — `find` / `filter` / `some` / `includes` / `indexOf` inside `map` / `forEach` / `filter` / `for`, or nested loops — is O(M×N) and allowed only when one side is a small fixed list (a constant, at most ~10 items), with a one-line comment saying so.
1.9. Every function — component, hook, helper, service, callback — is an arrow function assigned to a `const`: `export const formatPrice = (amount, currency) => { … }`. No `function` keyword in `src/`. An arrow function exists only after its line has run, so declare a helper above the code that calls it while the module loads.

## 2. Formatting

No formatter is used; match the existing code by hand:

2.1. 4-space indent (spaces, not tabs) in every file under `src/`: `.js`, `.jsx`, `.scss`, `.json`; single quotes, no semicolons, trailing commas in multi-line literals.
2.2. Max line length ~100 characters; break long JSX props onto separate lines.
2.3. A JSX element with more than 2 props (a spread such as `{...rest}` counts as one) is never written on one line, however short: each prop goes on its own line, the closing `>` or `/>` on its own line, and children on the lines between the tags. With 1-2 props it stays on one line when it fits in 2.2.

## 3. Naming

3.1. Components: `PascalCase`, one component per file, file named after it (`ProductCard.jsx`).
3.2. Hooks: `useCamelCase`, in `useXxx.js`.
3.3. Functions and variables: `camelCase`. Booleans start with `is` / `has` / `can` / `should`.
3.4. Constants: `UPPER_SNAKE_CASE` for module-level constant values. They live in a `constants/index.js`, grouped by topic; a component, hook or helper file does not declare its own. Where a constant goes depends on where it is used:
   - used by only one feature → `src/features/<feature>/constants/index.js`, imported by that feature's files with a relative path. Code outside the feature gets it only through the feature's `index.js` (5.3);
   - used by more than one feature, or by `app/`, `components/`, `hooks/`, `services/`, `utils/` or `i18n/` → `src/constants/index.js`, imported from `@/constants`;
   - when a second feature or a shared layer needs a feature constant, move it to `src/constants/index.js`.

   Names say what the value is without the file around it, with the unit when there is one (`LANGUAGE_STORAGE_KEY`, `MESSAGE_DURATION_MS`; not `STORAGE_KEY`, `TYPES`). Exceptions, which stay next to the code that uses them:
   - maps of CSS Module classes (`VARIANT_CLASSES`);
   - lists that hold components, icons or images (`HEADER_LINKS`, `LOGOS`);
   - initial state objects (`LOADING`);
   - mock data, in `services/mock/`;
   - maps of functions (`SORT_COMPARERS`).
3.5. Event handlers: `handleXxx` inside the component, `onXxx` for props.
3.6. CSS Module classes: `camelCase` (`styles.productTitle`); state modifiers as separate classes (`styles.isActive`).
3.7. Folders: `kebab-case` for features and pages (`features/flash-sale/`), `PascalCase` for a component folder that holds a component with its styles.

## 4. React

4.1. Function components and hooks only; no class components. Every component is an arrow function assigned to a `const` with the component's name, exported on the last line: `const ProductCard = ({ product }) => { … }`, then `export default ProductCard`. No `function ProductCard() { … }` and no anonymous default export.
4.2. Follow the Rules of Hooks (enforced by `react/rules-of-hooks`).
4.3. Files that export components export only components (`react/only-export-components`); put constants in a `constants/` folder (3.4) and shared helpers in separate files.
4.4. Do not store in state what can be derived from props or other state.
4.5. `useEffect` only to sync with something outside React (network, DOM, subscriptions) — not to transform data. Dependency arrays must be complete; effects with subscriptions/timers must clean up.
4.6. Lists use stable, unique `key`s (e.g. product `id`) — never the array index when items can be reordered, added or removed.
4.7. Use functional updates (`setX(prev => …)`) when the new state depends on the previous one.
4.8. Every async UI flow handles loading, empty and error states.
4.9. Keep components under ~150 lines; split when a component does more than one job.
4.10. Optimize (`memo`, `useMemo`, `useCallback`) only for a measured or obvious cost, not by default.
4.11. Reusable UI repeated across sections (product card, carousel, banner, section header, rating, price) is built once in `components/` and configured through props — no copy-pasted variants.
4.12. Context values that change often (e.g. cart) are memoized and split from rarely-changing ones so unrelated consumers do not re-render.
4.13. Build UI from components: each distinct, nameable piece of a screen (a card, a list item, a section header, a form field) is its own component rather than a block of JSX inside a bigger one.
4.14. Before creating a component, search `src/components/` and the feature's `components/` for one that fits; reuse it, or extend it through props, instead of creating a near-duplicate. A component written inside a feature moves to `src/components/` as soon as a second feature needs it (and loses any business dependency, per `architecture.md` → Layering rules 3).

## 5. Imports

5.1. Order: external packages → internal modules (`@/…`) → relative imports → assets → styles, separated by a blank line.
5.2. Use the `@/` alias (→ `src/`) for anything outside the current feature/folder; relative paths only within the same folder or feature. `src/app/` counts as one unit: its files import each other with relative paths.
5.3. Import a feature only through its `index.js` (`@/features/cart`), never its internal files.

## 6. Styling (SCSS Modules)

### 6.1 Files and loading

6.1.1. Each component's styles live next to it in `Xxx.module.scss`, imported as `styles`.
6.1.2. Design tokens are SCSS variables (no CSS custom properties, no runtime theming / dark mode) in `src/styles/`:
`_colors.scss`, `_typography.scss`, `_spacing.scss`, `_breakpoints.scss`, `_mixins.scss`, forwarded by `_index.scss`.
6.1.3. Every module file that needs tokens starts with `@use '@/styles' as *;`. `@import` is forbidden.
6.1.4. Partials in `src/styles/` (`_*.scss`) contain only variables, maps, mixins and functions — they emit no CSS.
6.1.5. Global styles only in `src/styles/global.scss` (reset, base typography), imported once in `main.jsx`. No global class names in module files (`:global` only with a comment saying why).

### 6.2 Colors

6.2.1. Colors are used only through tokens named `$<role>-<shade>` plus `$white`. No hex / `rgb()` / named colors in component styles. Use `rgba($token, alpha)` for transparency.
6.2.2. Roles are fixed to six ranges — do not add others: `gray`, `primary` (orange), `secondary` (blue), `success` (green), `warning` (yellow), `danger` (red).
6.2.3. Shades are `50, 100, 200, 300, 400, 500, 600, 700, 800, 900`. `500` is the base color of each role.
6.2.4. Colors are referenced by **role + shade**, never by visual name. There are no `pink`, `brown`, `navy`… tokens: a light red is `danger-50/100`, a dark orange is `primary-800/900`. Pick the role from what the element means (CTA, error, success…), not from how it looks.
6.2.5. Palette (source of truth for `_colors.scss`; `$white: #FFFFFF`):

| Role | 50 | 100 | 200 | 300 | 400 | **500** | 600 | 700 | 800 | 900 |
|---|---|---|---|---|---|---|---|---|---|---|
| gray | #F2F4F5 | #E4E7E9 | #C9CFD2 | #ADB7BC | #929FA5 | **#77878F** | #5F6C72 | #475156 | #303639 | #191C1F |
| primary | #FFF3EB | #FFE7D6 | #FFCEAD | #FFB685 | #FF9D5C | **#FA8232** | #DE732D | #99501F | #663514 | #331B0A |
| secondary | #EAF6FE | #D5EDFD | #ABDBFA | #81C9F8 | #57B7F5 | **#2DA5F3** | #2484C2 | #1B6392 | #124261 | #092131 |
| success | #EAF7E9 | #D5F0D3 | #ABE0A7 | #81D17C | #57C150 | **#2DB224** | #248E1D | #1B6B16 | #12470E | #092407 |
| warning | #FDFAE7 | #FBF4CE | #F7E99E | #F3DE6D | #EFD33D | **#EBC80C** | #BCA00A | #8D7807 | #5E5005 | #2F2802 |
| danger | #FDEEEE | #FCDEDE | #F8BCBC | #F59B9B | #F17979 | **#EE5858** | #BE4646 | #8F3535 | #5F2323 | #301212 |

### 6.3 Typography

6.3.1. Font family: Public Sans (one `$font-family` token).
6.3.2. Text styles (from Figma):
- `display-01` … `display-05`
- `heading-01` … `heading-05` (`heading-04`, `heading-05` uppercase)
- `label-01` … `label-05` (uppercase)
- `body-xxl`, `body-xl`, `body-lg`, `body-md`, `body-sm`, `body-tiny`, `body-xs`, each with weight `400`, `500` or `600` — except `body-xxl`, which has only `400`.
- `logo`, for the site name in the logo only
6.3.3. Text is styled only with the mixin `@include text(<style>)` or `@include text(<body-style>, <weight>)`. Do not set `font-size`, `font-weight`, `line-height`, `letter-spacing` or `font-family` directly in component styles.
6.3.4. Font size, line height and letter spacing of each style are defined once in `_typography.scss`, taken from Figma. Values: the Typography table in `docs/specs/0001-project-foundation.md`.

### 6.4 Units and values

6.4.1. Font sizes and spacing use `rem` through tokens (`$space-*`, on a 4px scale plus 6, 10 and 14 for Figma controls); borders use `px`. No magic numbers for spacing, radii, shadows or z-index — use `$space-*`, `$radius-*`, `$shadow-*`, `$z-*` tokens.
6.4.2. No `!important`.
6.4.3. Media queries only through the breakpoint mixins (§7); no raw `@media (min-width: …)`.
6.4.4. No `padding` value above 50px on any side, at any screen size, so layouts do not break on narrow screens. Larger offsets in the design are built with `max-width` + auto margins, `gap` or Grid / Flexbox.

### 6.5 Selectors

6.5.1. No ID selectors and no tag selectors in module files (`div`, `span`, `a`) — style classes.
6.5.2. `&` is used only for pseudo-classes / pseudo-elements, modifier classes and ARIA state attributes (`&:hover`, `&::before`, `&.isActive`, `&[aria-expanded='true']`); no `&-suffix` class building.
6.5.3. Nesting depth at most 6 levels.
6.5.4. Class names describe the role, not the look: `.price`, `.title`, not `.redText`, `.bigBox`.

### 6.6 Property order (mandatory)

6.6.1. Inside a rule, declarations follow this group order:
1. Positioning — `position`, `inset`/`top`/`right`/`bottom`/`left`, `z-index`
2. Box model — `display`, `flex*`/`grid*`/`gap`/`align*`/`justify*`, `width`/`height`, `margin`, `padding`, `border`, `box-sizing`, `overflow`
3. Typography — `@include text(…)`, `color`, `text-*`, `white-space`
4. Visual — `background`, `border-radius`, `box-shadow`, `opacity`
5. Other — `transition`, `animation`, `transform`, `cursor`, `pointer-events`
6.6.2. `@include` of non-typography mixins without a block (e.g. `container`) comes first in the rule. Breakpoint mixins with a block (`@include tablet { … }`) come after the base declarations, so they can override them; nested selectors come last.

### 6.7 States, motion and layout

6.7.1. Every interactive element has `:hover` and `:focus-visible` styles; never remove the focus outline without a replacement.
6.7.2. Animate only `transform` and `opacity`; durations and easings come from tokens. Wrap non-essential motion in `@media (prefers-reduced-motion: no-preference)`.
6.7.3. Layout with Flexbox / Grid; no `float`. Page width and side padding come from the shared `container` mixin.

### 6.8 In JSX

6.8.1. No inline `style={{…}}` except for truly dynamic values.
6.8.2. Use `clsx` or a template string for conditional classes — no string concatenation with `+`. (Install `clsx` only if an order names it.)

### 6.9 Icons

6.9.1. Icons come from `@phosphor-icons/react` (ADR 0001), imported one by one. Shapes that are not in that set (logo, flags) are custom SVG components. Do not add another icon library.

## 7. Responsive

7.1. Mobile-first: base styles target mobile; larger screens are added with the breakpoint mixins.
7.2. Breakpoints (in `_breakpoints.scss`): mobile < 768px, tablet 768–1199px, desktop ≥ 1200px. Do not use other values.
7.3. Every page and section must be usable at 360px width without horizontal scrolling.
7.4. Images are responsive (`max-width: 100%`), have fixed aspect ratio boxes to avoid layout shift, and below-the-fold images use `loading="lazy"`.

## 8. Internationalization (i18n)

8.1. No hard-coded user-visible text in components; use `t('key')` from `react-i18next`. Exception: the site name, which is the same in every language.
8.2. Keys are namespaced by feature/page in dot form: `cart.emptyTitle`, `home.bestDeals.title`.
8.3. Every key exists in both `vi.json` and `en.json`. Vietnamese is the default and fallback language.
8.4. Prices, numbers and dates are formatted with `Intl` according to the current language (helpers in `utils/`), never by string concatenation.

## 9. Accessibility

9.1. Interactive elements are real `<button>` / `<a>` / form controls, not clickable `<div>`s.
9.2. Images have `alt` (empty `alt=""` for decorative ones); form inputs have labels.
9.3. Icon-only buttons (cart, wishlist, carousel arrows) have an `aria-label`.

## 10. Security

10.1. No `dangerouslySetInnerHTML` unless the content is sanitized; say where in a comment.
10.2. No secrets, tokens or credentials in the code; config via `import.meta.env.VITE_*`.

## 11. Error handling

11.1. Do not swallow errors silently (`catch {}`); handle them or let them reach an error boundary.
11.2. Form errors are shown inline under the field.
11.3. A failed data load shows an error message inside that section with a "Retry" action; other sections keep working.
11.4. Unknown routes show the 404 page; unexpected render errors are caught by an error boundary at the layout level.

## 12. Tests

12.1. Test framework: not chosen yet (see `architecture.md` → Tech stack). Until then the tester verifies with lint, build and manual steps.
12.2. When chosen: test files sit next to the code (`Xxx.test.jsx`); shared helpers and fixtures in `src/test/`.
12.3. Tests are written by the tester from the spec; application code must stay testable (no hidden globals, side effects isolated in hooks/services).
