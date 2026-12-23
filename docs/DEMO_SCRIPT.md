# PulseAI — Project Demonstration & Walkthrough Script

Recommended recording length: **4–6 minutes**.

---

## 1. Introduction & Live URL (0:00 – 0:40)
- Introduce **PulseAI** and open the deployed **Vercel Live URL** (or `http://localhost:3000`).
- Toggle Light / Dark mode on `/` to showcase the Emerald Slate & Warm Alabaster / Obsidian Pine design system.

## 2. Real Authentication & Protected Routes (0:40 – 1:45)
- Open `/dashboard` while logged out → show the middleware redirect to `/login?next=%2Fdashboard`.
- Register a new account on `/register` (mention `crypto.scrypt` password hashing + `HttpOnly` HMAC-SHA256 session cookie).
- Sign out, attempt login with a **wrong password** → show `401 Unauthorized` error alert.
- Sign back in with the correct password and land on `/dashboard`.

## 3. Dashboard & Backend REST Analytics (1:45 – 2:30)
- Show KPI cards, Recharts Area/Bar charts loaded from `GET /api/analytics`, and clickable notification detail modal (rendered via React Portal).
- Resize the browser window to demonstrate the responsive mobile drawer.

## 4. Streaming AI Assistant (2:30 – 3:45)
- Open `/assistant`.
- Show the honest Gemini model selector (`Gemini 2.5 Flash`, `Gemini 2.5 Pro`, `Gemini 2.0 Flash`).
- Send a prompt and highlight **live token-by-token SSE streaming** plus the **Stop** button (`AbortController`) and **Copy** action.

## 5. Projects Full CRUD API (3:45 – 4:40)
- Open `/projects`: create a new project (`POST /api/projects`), edit it (`PATCH`), switch Cards/Table views, search, filter, sort, paginate, and delete (`DELETE`).
- Briefly mention `GET /api/analytics` updates dynamically from workspace projects.

## 6. Settings, Testing & Production Readiness (4:40 – 5:30)
- Open `/settings`: show server-persisted profile update (`PATCH /api/auth/profile`) and password change (`POST /api/auth/change-password`).
- Show `.github/workflows/ci.yml`, Vitest results (**7 files, 24 tests**), Playwright E2E report/screenshots in `docs/screenshots/`, and wrap up.
