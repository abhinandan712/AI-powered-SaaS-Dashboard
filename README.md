# PulseAI — AI-Powered SaaS Dashboard

A modern, responsive, production-ready AI-powered SaaS web application built with **Next.js 15.5 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Recharts**, **React Hook Form**, **Zod**, **Framer Motion**, and **streaming Google Gemini API**.

- **Live Demo URL:** `https://<your-vercel-domain>.vercel.app` *(update immediately after deploying to Vercel)*
- **GitHub Repository:** `https://github.com/<your-username>/pulseai-saas-dashboard`

---

## Key Features

- **Landing Page (`/`):** Responsive navbar, hero section, features grid, how-it-works section, pricing tiers, testimonials, and footer.
- **Real Server-Side Authentication (`/login`, `/register`, `/forgot-password`):**
  - Password hashing with Node's built-in `crypto.scrypt` + per-user random salt + constant-time `crypto.timingSafeEqual` verification.
  - Duplicate-email detection (`409 Conflict`) and wrong-password rejection (`401 Unauthorized`).
  - Signed `HttpOnly`, `SameSite=Lax`, `Secure` (prod) HMAC-SHA256 session cookies (`pulseai_session`).
  - Protected workspace routes via `src/middleware.ts` (unauthenticated visitors redirect to `/login?next=<path>`).
- **Dashboard (`/dashboard`):** KPI cards, interactive Recharts area & bar charts loaded from `GET /api/analytics`, recent activity feed, quick actions, and clickable notification detail modal (via React Portal).
- **Streaming AI Assistant (`/assistant`):**
  - Real-time incremental SSE streaming from Google Gemini (`streamGenerateContent?alt=sse`) via `POST /api/chat`.
  - Honest model selector exposing real Gemini models (`Gemini 2.5 Flash`, `Gemini 2.5 Pro`, `Gemini 2.0 Flash`).
  - **Stop** button (`AbortController`), **Retry** on error, chat history sidebar, copy-to-clipboard, typing indicator, suggested prompts, and per-user rate limiting (20 req/min).
- **Projects Management (`/projects`):** Full backend REST CRUD (`GET`/`POST /api/projects`, `PATCH`/`DELETE /api/projects/[id]`) with live search, status filter, sorting, pagination, card/table view switcher, loading skeletons, empty states, and error retry.
- **Analytics (`/analytics`):** Aggregated 6-month usage trends, median latency curves, and per-model breakdown served from `GET /api/analytics`.
- **Settings (`/settings`):** Server-persisted profile updates (`PATCH /api/auth/profile`), real password change (`POST /api/auth/change-password`), light/dark theme switcher, and notification preferences.

## Architecture & Folder Structure

```text
.
├── .github/workflows/ci.yml       # Typecheck, lint, Vitest, build & Playwright E2E CI
├── docs/
│   ├── AI_DEVELOPMENT.md          # Prompt engineering, streaming design & code review
│   ├── DEMO_SCRIPT.md             # 4–6 minute walkthrough & presentation guide
│   ├── DESIGN_SYSTEM.md           # Colors, typography, spacing & accessibility specs
│   ├── TESTING_REPORT.md          # Vitest & Playwright results + screenshot index
│   └── screenshots/               # Captured Playwright desktop & mobile screenshots
├── e2e/app.spec.ts                # End-to-end Playwright test scenarios
├── src/
│   ├── __tests__/                 # 7 Vitest suites (unit, component, auth, API routes)
│   ├── app/
│   │   ├── api/
│   │   │   ├── analytics/route.ts         # GET /api/analytics (authenticated)
│   │   │   ├── auth/
│   │   │   │   ├── change-password/route.ts
│   │   │   │   ├── login/route.ts
│   │   │   │   ├── logout/route.ts
│   │   │   │   ├── profile/route.ts
│   │   │   │   ├── register/route.ts
│   │   │   │   └── session/route.ts
│   │   │   ├── chat/route.ts              # POST /api/chat (streaming Gemini SSE)
│   │   │   └── projects/
│   │   │       ├── route.ts               # GET, POST /api/projects
│   │   │       └── [id]/route.ts          # PATCH, DELETE /api/projects/[id]
│   │   ├── (app)/                         # Protected workspace shell (Sidebar + Topbar)
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── assistant/page.tsx
│   │   │   ├── projects/page.tsx
│   │   │   ├── analytics/page.tsx
│   │   │   └── settings/page.tsx
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   ├── forgot-password/page.tsx
│   │   ├── robots.ts                      # Crawler policy
│   │   ├── sitemap.ts                     # Dynamic sitemap.xml
│   │   ├── layout.tsx                     # Metadata, OG/Twitter, fonts, skip-link
│   │   ├── globals.css                    # Emerald Slate / Obsidian Pine tokens
│   │   └── page.tsx                       # Landing page
│   ├── components/                        # Reusable UI & feature components
│   ├── constants/                         # Nav, models & initial notifications
│   ├── hooks/                             # useLocalStorage
│   ├── lib/
│   │   ├── password.ts                    # crypto.scrypt hashing & timingSafeEqual
│   │   ├── projects-store.ts              # Workspace-scoped projects & analytics store
│   │   ├── session.ts                     # HMAC-SHA256 HttpOnly session tokens
│   │   ├── users-store.ts                 # Server-side user repository
│   │   ├── utils.ts
│   │   └── validations.ts                 # Shared Zod schemas
│   ├── services/                          # Typed client REST & SSE wrappers
│   ├── types/
│   └── middleware.ts                      # Route protection guard
├── .env.example
├── next.config.ts                         # Security headers (CSP, X-Frame-Options, etc.)
├── playwright.config.ts
└── vitest.config.mjs
```

## Security Highlights

- **Upgraded Next.js `15.5.x`** resolving the critical `CVE-2025-66478` advisory.
- **No hardcoded production secrets:** `src/lib/session.ts` throws an explicit error in `production` if `SESSION_SECRET` is missing or shorter than 16 characters.
- **Password safety:** Per-user random 16-byte salt + `crypto.scrypt` hashing + `crypto.timingSafeEqual`. Password hashes and salts are never returned by APIs or stored in `localStorage`.
- **Server-side authorization:** Every protected API route (`/api/chat`, `/api/projects`, `/api/projects/[id]`, `/api/analytics`, `/api/auth/session`, `/api/auth/profile`, `/api/auth/change-password`) verifies the signed `HttpOnly` cookie and returns `401` when unauthenticated.
- **HTTP Security Headers:** `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy` in `next.config.ts`.
- **Input validation & rate limiting:** Zod validation on both client and server plus per-user rate limiting on `/api/chat`.

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template and fill in values
cp .env.example .env.local
# Generate a strong SESSION_SECRET:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Testing & Verification

```bash
npm run typecheck   # TypeScript strict checks
npm run lint        # ESLint checks
npm test            # Vitest unit, component & API route tests (24 tests)
npm run build       # Production Next.js build
npm run test:e2e    # Playwright end-to-end tests + screenshots
```

See [docs/TESTING_REPORT.md](docs/TESTING_REPORT.md) for the exact latest results and screenshots.

## Vercel Deployment Guide

1. Push your repository to GitHub (verify `.env.local` is ignored).
2. Go to [vercel.com/new](https://vercel.com/new) and import `pulseai-saas-dashboard`.
3. Add these **Environment Variables**:
   - `GEMINI_API_KEY` — Your Google AI Studio Gemini API key (**Production**, **Preview**, **Development**).
   - `SESSION_SECRET` — Strong 64-char hex secret from `crypto.randomBytes(32).toString('hex')` (**Production**, **Preview**).
   - `NEXT_PUBLIC_APP_URL` — Your deployed URL, e.g. `https://pulseai-saas-dashboard.vercel.app` (**Production**).
4. Click **Deploy** (Vercel uses the default Next.js preset automatically).
5. Run the post-deploy smoke test:
   - `/` loads cleanly with light/dark mode toggle
   - Visiting `/dashboard` logged out redirects to `/login?next=%2Fdashboard`
   - Register a new account, sign out, confirm wrong password fails (`401`), sign in with correct password
   - Send a prompt on `/assistant` and verify live streaming tokens
   - Create, edit, search, and delete a project on `/projects`
   - Check `/analytics` charts and mobile viewport (`375px`)

## Known Limitations

- **Serverless in-memory stores:** `src/lib/users-store.ts` and `src/lib/projects-store.ts` use `globalThis`-backed in-memory repositories so evaluators can run the app immediately without provisioning a database. In multi-instance serverless hosting (e.g., Vercel Functions), in-memory records reset on cold starts. Connect a managed PostgreSQL/Supabase/KV adapter behind these interfaces using `DATABASE_URL` for durable production persistence.
- **Password reset email:** `/forgot-password` validates emails and confirms the UI flow; connecting an email provider (e.g., Resend / SendGrid) is required to deliver actual reset links.
- **Transitive npm audit warnings:** Upgrading `next` to `15.5.x` eliminated the critical vulnerability (`CVE-2025-66478`). Two transitive high advisories remain in `next@15`'s bundled `postcss` (requires breaking `next@16` major bump) and `sharp`.
