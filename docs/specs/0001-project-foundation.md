# 0001 Project foundation

Version: v2
Status: Ready
Date: 2026-12-17

## Problem / goal

`src/` is still the default Vite template. Before any storefront screen can be built, the project needs the libraries, folder structure, design tokens, routing, i18n and app shell decided in `docs/rules/`. The shell is temporary: the real header, footer and pages come in later tasks.

Design source: Figma file "Clicon - eCommerce Marketplace Website" (pages Style Guide, Website, Component). Values below marked **provisional** are not from Figma.

## Business rules

1. The storefront has these URLs, in English, the same for both languages:

   | Page | URL | Page name vi | Page name en |
   |---|---|---|---|
   | Home | `/` | Trang chủ | Home |
   | Product listing | `/products` | Sản phẩm | Products |
   | Category | `/categories/:slug` | Danh mục | Category |
   | Product detail | `/products/:id` | Chi tiết sản phẩm | Product details |
   | Search | `/search` (query in `?q=`) | Tìm kiếm | Search |
   | Cart | `/cart` | Giỏ hàng | Cart |
   | Checkout | `/checkout` | Thanh toán | Checkout |
   | Account | `/account` | Tài khoản | Account |
   | Not found | any other URL | Không tìm thấy trang | Page not found |

2. Languages are Vietnamese (`vi`) and English (`en`). With no saved choice the site is in Vietnamese, whatever the browser language is.
3. When the shopper changes language, the whole UI changes at once without a page reload, and the choice is remembered in that browser for later visits.
4. A missing, invalid or unreadable saved choice means Vietnamese. If the browser blocks storage, switching still works for the current visit.
5. The `lang` attribute of `<html>` always matches the current language.
6. Every page shares one layout: header, page content, footer.
7. The site is responsive from the start: every screen works on mobile, tablet and desktop, built mobile-first.
8. An unexpected render error in a page shows an error message with a "Retry" action that reloads the page; header and footer stay visible.

## Scope

**In scope**
- Dependencies: `react-router`, `i18next`, `react-i18next`, `@fontsource-variable/public-sans`; dev: `sass`, `stylelint`, `stylelint-config-standard-scss`, `stylelint-order`.
- Config: `@/` alias → `src/`; Stylelint config enforcing the property order of coding-style §6.6; script `lint:css`; `.env.example`.
- SCSS tokens, mixins and global styles (below).
- Router, layout route, lazy pages, 404 page, page error fallback.
- i18n setup with `vi.json` / `en.json`.
- `services/http.js` and a helper in `services/mock/` that returns mock data as a Promise with an optional delay.
- Temporary shell: header with the site name linking to `/`, links to products, cart and account, and the language switcher; footer with one line of text. Each page shows only its name as `<h1>`.
- Removal of the template code and assets: `src/App.jsx`, `src/App.css`, `src/index.css`, `src/assets/*`, `public/icons.svg`. `public/favicon.svg` stays.

**Out of scope**
- Real header, footer and page design; icons; product data; cart or account logic; test framework; admin area; dark mode.
- Folders with no content yet (`features/`, shared `hooks/`, `utils/`…) are created by the first task that needs them.

## Design tokens

Values are px in Figma; text sizes and spacing are output in `rem` (16px base).

**Colors**: the palette in coding-style §6.2.5.

**Typography**: font Public Sans. Size / line height in px.

| Style | Size / line | Weight | Letter spacing | Case |
|---|---|---|---|---|
| display-01 | 64 / 72 | 600 | 0 | |
| display-02 | 56 / 64 | 600 | 0 | |
| display-03 | 48 / 56 | 600 | 0 | |
| display-04 | 40 / 48 | 600 | 0 | |
| display-05 | 36 / 44 | 600 | 0 | |
| heading-01 | 32 / 40 | 600 | 0 | |
| heading-02 | 28 / 32 | 600 | 0 | |
| heading-03 | 24 / 32 | 600 | 0 | |
| heading-04 (Figma style `Heading/06`) | 16 / 56 | 700 | 1.2% (0.012em) | uppercase |
| heading-05 (Figma style `Heading/07`) | 14 / 48 | 700 | 1.2% (0.012em) | uppercase |
| label-01 | 18 / 28 | 500 | 0 | uppercase |
| label-02 | 16 / 24 | 500 | 0 | uppercase |
| label-03 | 14 / 20 | 500 | 0 | uppercase |
| label-04 | 12 / 18 (Figma: 150%) | 500 | 0 | uppercase |
| label-05 | 11 / 16 | 500 | 0 | uppercase |
| body-xxl | 24 / 32 | 400 only | 0 | |
| body-xl | 20 / 28 | 400, 500, 600 | 0 | |
| body-lg | 18 / 24 | 400, 500, 600 | 0 | |
| body-md | 16 / 24 | 400, 500, 600 | 0 | |
| body-sm | 14 / 20 | 400, 500, 600 | 0 | |
| body-tiny | 12 / 16 | 400, 500, 600 | 0 | |
| body-xs | 11 / 12 | 400, 500, 600 | 0 | |

`heading-04` / `heading-05` are button text styles; the tall line height sets the button height. An unknown style, or a weight the style does not have, fails the build with a clear message.

**Layout**
- Container: content at most 1320px wide, centered with `max-width` and auto margins — the 300px Figma margins are never padding (Figma: 1920 frame, 300 margins). Side padding 24px at every width (Figma mobile margin; tablet and small desktop **provisional**).
- Grid gutter: 12px on mobile (Figma), 24px on desktop (Figma), 24px on tablet (**provisional**).
- Breakpoint mixins: tablet ≥ 768px, desktop ≥ 1200px.

**Other**
- `$shadow-dropdown`: `0 8px 40px 0 rgba(0, 0, 0, 0.12)` (Figma).
- `$radius-sm`: 3px (Figma product card). `$radius-full` for pills and circles: 9999px (**provisional**).
- `$space-*`: 4px scale — `$space-4`, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80 (**provisional**), named by their px value. No padding above 50px (coding-style §6.4.4): `$space-64` and `$space-80` are for `margin` and `gap` only, and Stylelint rejects them in any `padding*` property.
- `$z-*`: header, dropdown, modal, toast, in rising order (**provisional**).
- Durations 150ms and 300ms, one standard easing (**provisional**).

## User flows

1. First visit to `/`: Vietnamese shell and the home page name.
2. Shopper picks English: all text changes, URL unchanged. They reload or come back later: still English.
3. Shopper clicks a header link: content changes without a full page load; header and footer stay.
4. A page still downloading shows a loading message in the content area.
5. Unknown URL: the 404 page inside the layout, with a link to `/`.
6. A page crashes: the error message and "Retry" inside the layout.

## Acceptance criteria

- AC-1: Given a clean checkout, when `npm install`, `npm run lint`, `npm run lint:css` and `npm run build` run, then all succeed with no errors.
- AC-2: Given the running app, when each URL in rule 1 is opened directly, then the shared layout and that page's name are shown.
- AC-3: Given an unknown URL, when it is opened, then the 404 page with a link to `/` is shown inside the layout.
- AC-4: Given no saved language and an English browser, when the site opens, then it is in Vietnamese and `<html lang="vi">`.
- AC-5: Given the site in Vietnamese, when the shopper picks English, then all visible text and `<html lang>` change without a reload, and stay English after a reload.
- AC-6: Given an invalid saved language or blocked storage, when the site opens, then it is in Vietnamese and does not crash.
- AC-7: Given a page that throws while rendering, when it is opened, then the error message and "Retry" are shown and header and footer stay visible.
- AC-8: Given `vi.json` and `en.json`, then both have the same keys and no component has hard-coded visible text (the site name excepted).
- AC-9: Given any text style in the table, when used through the `text` mixin, then the CSS output matches the table; an unknown style or weight fails the build.
- AC-10: Given screens 360, 768, 1200 and 1920px wide, then every page is usable without horizontal scrolling and nothing in the header or footer overflows or overlaps.
- AC-11: Given the header by keyboard, then every link and the language switcher can be reached and used, with a visible focus.
- AC-12: Given the build output, then every page except home is in its own chunk, and Public Sans is served from the site, with no request to another host.
- AC-13: Given a style with `padding: $space-64`, when `npm run lint:css` runs, then it fails; and no padding in the code exceeds 50px.
- AC-14: Given the repository after the change, then none of the template files listed in Scope remain.

## Edge cases

- `/search` without `q`, unknown product ids and category slugs: the page name is shown; real handling comes with those features.
- Trailing slash (`/cart/`): same page as without it.
- `VITE_API_BASE_URL` is unset: nothing calls the API yet, so nothing breaks.

## Constraints & decisions

- `docs/rules/architecture.md` and `docs/rules/coding-style.md` apply in full.
- Font is self-hosted through npm rather than loaded from Google Fonts: no third-party request, and it is versioned with the code.
- The saved language lives in `localStorage`.
- The site name shown in the temporary header is `ecm2`.
- After approval main fills in the typography TODO (coding-style §6.3.4) with a pointer to this table; after the work is done main sets the installed libraries to "in use" in `architecture.md`.

## Open questions

None.

## Changelog

- v1 (2026-12-17): initial.
- v2 (2026-12-17): responsive is an explicit rule (rule 7, AC-10); padding limited to 50px (tokens, container, AC-13).
