# Coding style

<!--
Hướng dẫn: file này là chuẩn code mà coder phải theo và reviewer dùng để chấm.
Phần đánh dấu TODO là chỗ bạn cần điền hoặc xác nhận. Các rule có sẵn là đề xuất
dựa trên code hiện tại (React 19 + Vite, JSX) — sửa/xoá tuỳ ý.
Mỗi rule nên ngắn, kiểm tra được, và có số để reviewer trích dẫn (vd: "coding-style §3.2").
-->

## 1. General

1.1. Code must pass `npm run lint` (Oxlint, `.oxlintrc.json`) and `npm run build` with no errors.
1.2. Language: JavaScript (ES modules) + JSX. TODO: switch to TypeScript?
1.3. No dead code, commented-out code, or leftover `console.log`.
1.4. Names in code are in English and follow the terms in `GLOSSARY.md`.

## 2. Formatting

Matching the existing code:

2.1. 2-space indent, single quotes, no semicolons, trailing commas in multi-line literals.
2.2. TODO: add a formatter (e.g. Prettier) so this is automatic?

## 3. Naming

3.1. Components: `PascalCase`, one component per file, file named after it (`UserCard.jsx`).
3.2. Hooks: `useCamelCase`, in `useXxx.js`.
3.3. Functions and variables: `camelCase`. Booleans start with `is` / `has` / `can` / `should`.
3.4. Constants: `UPPER_SNAKE_CASE` for module-level constant values.
3.5. Event handlers: `handleXxx` inside the component, `onXxx` for props.
3.6. CSS classes: TODO (kebab-case / BEM / CSS Modules camelCase).

## 4. React

4.1. Function components and hooks only; no class components.
4.2. Follow the Rules of Hooks (enforced by `react/rules-of-hooks`).
4.3. Files that export components export only components (`react/only-export-components`); put shared constants/helpers in separate files.
4.4. Do not store in state what can be derived from props or other state.
4.5. `useEffect` only to sync with something outside React (network, DOM, subscriptions) — not to transform data. Dependency arrays must be complete; effects with subscriptions/timers must clean up.
4.6. Lists use stable, unique `key`s — never the array index when items can be reordered, added or removed.
4.7. Use functional updates (`setX(prev => …)`) when the new state depends on the previous one.
4.8. Every async UI flow handles loading, empty and error states.
4.9. Keep components small: TODO max ~150 lines; split when a component does more than one job.
4.10. Optimize (`memo`, `useMemo`, `useCallback`) only for a measured or obvious cost, not by default.

## 5. Imports

5.1. Order: external packages → internal modules → assets → styles, separated by a blank line.
5.2. TODO: path alias (e.g. `@/` → `src/`) or relative paths only?

## 6. Styling

6.1. TODO: chosen approach (see `architecture.md` → Tech stack).
6.2. No inline `style={{…}}` except for truly dynamic values.

## 7. Accessibility

7.1. Interactive elements are real `<button>` / `<a>` / form controls, not clickable `<div>`s.
7.2. Images have `alt` (empty `alt=""` for decorative ones); form inputs have labels.

## 8. Security

8.1. No `dangerouslySetInnerHTML` unless the content is sanitized; say where in a comment.
8.2. No secrets, tokens or credentials in the code; config via `import.meta.env.VITE_*`.

## 9. Error handling

9.1. Do not swallow errors silently (`catch {}`); handle them or let them reach an error boundary.
9.2. TODO: how errors are shown to the user (toast, inline message, error page).

## 10. Tests

10.1. Test files sit next to the code: `Xxx.test.jsx`. TODO: confirm.
10.2. Tests are written by the tester from the spec; application code must stay testable (no hidden globals, side effects isolated in hooks/services).
