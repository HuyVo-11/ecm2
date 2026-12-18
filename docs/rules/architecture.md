# Architecture

<!--
Hướng dẫn: file này mô tả dự án và cấu trúc code. Coder đọc để biết đặt code ở đâu,
reviewer đọc để đánh giá. Viết mỗi rule thành một câu ngắn, kiểm tra được.
-->

## Project overview

- **Name**: ecm2
- **What it is**: an e-commerce marketplace web app.
- **Phase 1 (now)**: the shopper-facing storefront only.
- **Later**: an admin area (separate route group `/admin` with its own layout — decided by an ADR when work starts).
- **Backend**: none yet. All data comes from mock data behind `services/` (see Data layer).
- **Main screens (phase 1)**: home, category / product listing, product detail, search, cart, checkout, account. The home page is built from sections: top bar, header (logo, search, cart, account), hero banner, service strip, Best Deals, category carousel, featured products, promo banners, product lists (flash sale, best sellers, top rated, new arrivals), latest news, newsletter, footer.

## Tech stack

| Concern | Choice | Status |
|---|---|---|
| Language | JavaScript (ES modules) + JSX — no TypeScript | in use |
| UI | React 19 | in use |
| Build / dev server | Vite 8 + `@vitejs/plugin-react` | in use |
| Lint | Oxlint (`react`, `oxc` plugins) — see `.oxlintrc.json` | in use |
| Routing | React Router | in use |
| State management | React state + Context (no Redux / Zustand) | decided |
| Data fetching / API | One shared `fetch` wrapper in `services/`; mock data until a backend exists | decided |
| Styling | SCSS Modules (`sass`); tokens as SCSS variables in `src/styles/`, no runtime theming / dark mode — see `coding-style.md` §6 | in use |
| Style lint | Stylelint (`stylelint-config-standard-scss` + property-order plugin), script `npm run lint:css` | in use |
| Font | Public Sans | in use |
| Icons | Phosphor Icons (`@phosphor-icons/react`) — see [ADR 0001](../adr/0001-phosphor-icons.md) | in use |
| i18n | `react-i18next`; languages: Vietnamese (default) + English | in use |
| Formatter | None (no Prettier); format by hand per `coding-style.md` §2 | decided |
| Testing | Not chosen yet. The main agent decides it (ADR, with the user's OK); the coder installs it on a main-agent order. The tester never installs anything. | — |

Do not add a new library for a concern listed here without it being decided in this file or an ADR in `docs/adr/`. "Decided, not installed" libraries are installed by the coder only when a main-agent order names them.

## Folder structure

```
src/
├── main.jsx        # entry: mounts <App />
├── app/            # app shell: App.jsx, router, providers (Context), layouts
├── pages/          # one folder per route/screen; composes features, little logic
├── features/       # one folder per business feature (cart, product, search, home sections…)
│   └── <feature>/
│       ├── components/
│       ├── hooks/
│       ├── constants/      # index.js: constants only this feature uses (coding-style.md 3.4)
│       ├── api.js          # calls services/ for this feature
│       └── index.js        # public exports of the feature
├── components/     # shared, business-agnostic UI (Button, Carousel, Banner, Rating, PriceTag, SectionHeader, ProductCard…)
├── hooks/          # shared hooks
├── constants/      # index.js: shared constants (coding-style.md 3.4)
├── services/       # fetch wrapper, API modules, mock data
│   ├── http.js
│   └── mock/
├── i18n/           # i18next setup + locales/vi.json, locales/en.json
├── styles/         # SCSS tokens (_colors, _typography, _spacing, _breakpoints, _mixins, _index) + global.scss
├── utils/          # pure helper functions (formatPrice, …)
└── assets/         # images, svgs imported by components
public/             # static files served as-is
```

Admin (later) gets its own pages under `pages/admin/` and features under `features/admin-*` or a separate folder — decided by ADR.

## Layering rules

1. Dependency direction: `pages` → `features` → `components` / `hooks` / `services` / `utils`. Never the other way. Every layer may import `src/constants/`, which itself imports only `utils/paths.js`; `paths.js` imports no constants, so there is no cycle. A feature's `constants/` is imported only by files of that feature (others go through its `index.js`) and itself imports only `src/constants/` and `utils/`.
2. Components and pages do not call `fetch` or import mock data directly; they go through a feature `api.js` or `services/`.
3. `components/` (shared) must not import from `features/`, `pages/` or `services/`; they get data through props.
4. A feature must not import another feature's internals — only what it exports from its `index.js`.
5. Business logic (price totals, cart rules, filters) lives in hooks or plain functions, not inside JSX.
6. Global client state (cart, current user) lives in a Context provider under `app/` or the owning feature; each Context exposes a `useXxx()` hook and is not read with `useContext` directly elsewhere. The current language is held by i18next (`src/i18n/`) and read with `useTranslation()`, with no Context of its own.

## Data layer (mock → real API)

1. `services/http.js` is the only place that calls `fetch`. It sets the base URL from `import.meta.env.VITE_API_BASE_URL`, parses JSON and throws an error on non-2xx responses.
2. While there is no backend, service functions return mock data from `services/mock/` wrapped in a Promise (optionally with a small delay), with the same shape the real API will return.
3. Switching from mock to the real API must only change code inside `services/` — no component, hook or page changes.
4. Mock data uses realistic values and the field names from `GLOSSARY.md`.

## Routing

1. Routes are defined in one place: `app/router.jsx`.
2. Each route renders a component from `pages/`. Pages are lazy-loaded (`React.lazy`) except the home page.
3. Unknown routes render a 404 page.
4. Shared layout (header, footer) is a layout route, not repeated in every page.

## Environment & config

- Environment variables: Vite `import.meta.env.VITE_*` only. Never commit secrets; keep a `.env.example` listing every variable.
- Variables: `VITE_API_BASE_URL` (unused until a backend exists), `VITE_USE_MOCK` (`true` while mocking).
- Environments: dev only for now. TODO: staging / prod when a backend exists.

## Decisions

Significant decisions are recorded as ADRs in `docs/adr/`. Link them here when they affect structure.
