# Architecture

<!--
Hướng dẫn: file này mô tả dự án và cấu trúc code. Coder đọc để biết đặt code ở đâu,
reviewer đọc để đánh giá. Phần đánh dấu TODO là chỗ bạn cần điền.
Viết mỗi rule thành một câu ngắn, kiểm tra được ("Không gọi API trực tiếp trong component"),
tránh câu chung chung ("Code phải sạch").
-->

## Project overview

- **Name**: ecm2
- **What it is**: TODO — sản phẩm là gì, phục vụ ai, mục tiêu chính.
- **Main features / modules**: TODO

## Tech stack

| Concern | Choice | Status |
|---|---|---|
| UI | React 19 (JSX, no TypeScript) | in use |
| Build / dev server | Vite 8 + `@vitejs/plugin-react` | in use |
| Lint | Oxlint (`react`, `oxc` plugins) — see `.oxlintrc.json` | in use |
| Routing | TODO | — |
| State management | TODO | — |
| Data fetching / API | TODO | — |
| Styling | Plain CSS files (`App.css`, `index.css`) — TODO: keep, or CSS Modules / Tailwind / …? | in use |
| Testing | TODO — not chosen yet. The analyst decides it (ADR, with the user's OK); the coder installs it on an analyst order. The tester never installs anything. | — |

Do not add a new library for a concern listed here without it being decided in this file or an ADR in `docs/adr/`.

## Folder structure

Current:

```
src/
├── main.jsx        # entry: mounts <App /> in StrictMode
├── App.jsx         # root component
├── App.css, index.css
└── assets/         # images, svgs imported by components
public/             # static files served as-is
```

Target — TODO: confirm or change:

```
src/
├── app/            # app shell, providers, routing
├── pages/          # one folder per route/screen
├── features/       # one folder per business feature (components, hooks, api, tests)
├── components/     # shared, business-agnostic UI components
├── hooks/          # shared hooks
├── services/       # API clients, external integrations
├── utils/          # pure helper functions
└── assets/
```

## Layering rules

<!-- TODO: chỉnh theo dự án -->

1. Components do not call `fetch` / API clients directly; they go through `services/` (or feature `api` modules).
2. `components/` (shared) must not import from `features/` or `pages/`.
3. A feature must not import another feature's internals — only what it exports from its `index.js`.
4. Business logic lives in hooks or plain functions, not inside JSX.

## Environment & config

- Environment variables: Vite `import.meta.env.VITE_*` only. Never commit secrets. TODO: list required variables.
- TODO: environments (dev / staging / prod), API base URLs.

## Decisions

Significant decisions are recorded as ADRs in `docs/adr/`. Link them here when they affect structure.
