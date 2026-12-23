# PulseAI — AI-Powered SaaS Dashboard

A modern, responsive, production-ready AI-powered SaaS web application built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Recharts**, **React Hook Form**, **Zod**, **Framer Motion**, and the **Google Gemini API**.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Architecture & Folder Structure](#architecture--folder-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [AI & API Integration](#ai--api-integration)
- [Testing & Quality Assurance](#testing--quality-assurance)
- [Security & Accessibility](#security--accessibility)
- [Deployment](#deployment)
- [Documentation Index](#documentation-index)
- [Known Limitations](#known-limitations)

---

## Project Overview

- **Objective:** Provide product and engineering teams with a clean, unified SaaS workspace to interact with generative AI, manage AI initiatives, and monitor usage/latency analytics.
- **Target Users:** SaaS founders, product managers, operations leads, and AI engineers.
- **Design Identity:** Emerald Slate & Warm Alabaster (light mode) / Obsidian Pine (dark mode), inspired by the clarity and speed of Linear, Vercel, and Notion.

## Key Features

- **Landing Page (`/`):** Responsive navbar, hero section, features grid, how-it-works section, pricing tiers, testimonials, and footer.
- **Authentication (`/login`, `/register`, `/forgot-password`):** Client-side forms validated with React Hook Form + Zod, password visibility toggle, and local session persistence.
- **Dashboard (`/dashboard`):** Welcome banner, KPI summary cards, interactive Recharts area & bar charts, recent activity feed, and quick actions.
- **AI Assistant (`/assistant`):** Multi-turn chat interface connected to the **Google Gemini API** via a server-side Next.js Route Handler (`/api/chat`), with chat history sidebar, suggested prompts, typing indicator, copy-to-clipboard, and error/retry states.
- **Projects Management (`/projects`):** Full CRUD (Create, Edit, Delete modals), card/table view toggle, live search, status filter, sorting, pagination, empty states, and `localStorage` persistence.
- **Analytics (`/analytics`):** Interactive line & bar charts for monthly AI requests, median response latency, and per-model breakdown.
- **Settings (`/settings`):** Profile form, light/dark theme switcher, notification toggles, and password management (RHF + Zod).

## Tech Stack

| Category | Technology |
| :--- | :--- |
| Framework | Next.js 15 (App Router) |
| UI & Language | React 19, TypeScript 5 (`strict: true`) |
| Styling | Tailwind CSS v4 + CSS custom property tokens |
| Charts | Recharts |
| Forms & Validation | React Hook Form + Zod |
| Animations & Feedback | Framer Motion, Sonner toasts |
| Icons | Lucide React |
| AI Integration | Google Gemini API (server-side `/api/chat`) |
| Unit / Component Testing | Vitest + React Testing Library + jsdom |
| End-to-End Testing | Playwright (spec included) |
| CI/CD | GitHub Actions (`.github/workflows/ci.yml`) |

## Architecture & Folder Structure

```text
.
├── .github/workflows/ci.yml   # Automated typecheck, lint, test & build pipeline
├── docs/
│   ├── AI_DEVELOPMENT.md      # AI-assisted workflow, prompts & code review notes
│   ├── DEMO_SCRIPT.md         # Presentation & video walkthrough guide
│   ├── DESIGN_SYSTEM.md       # Colors, typography, spacing & accessibility specs
│   └── TESTING_REPORT.md      # Unit, component & E2E testing summary
├── e2e/app.spec.ts            # Playwright E2E test scenarios
├── src/
│   ├── __tests__/             # Vitest unit & component tests
│   ├── app/
│   │   ├── api/chat/route.ts  # Server-side Gemini API Route Handler (Zod validated)
│   │   ├── (app)/             # Shared collapsible Sidebar + Topbar layout group
│   │   │   ├── dashboard/
│   │   │   ├── assistant/
│   │   │   ├── projects/
│   │   │   ├── analytics/
│   │   │   └── settings/
│   │   ├── login/
│   │   ├── register/
│   │   ├── forgot-password/
│   │   ├── globals.css        # Design system tokens & accessibility styles
│   │   ├── layout.tsx         # Root layout, fonts, ThemeProvider, Toaster
│   │   └── page.tsx           # Landing page
│   ├── components/            # Layout, assistant, projects & reusable UI primitives
│   ├── constants/             # Navigation & model lists
│   ├── hooks/                 # Custom React hooks (useLocalStorage)
│   ├── lib/                   # Utilities & Zod validation schemas
│   ├── services/              # Isolated API service boundaries (ai, auth, projects)
│   └── types/                 # Shared TypeScript interfaces
├── .env.example               # Environment variable template (no secrets)
├── next.config.ts             # Next.js config + HTTP security headers
├── playwright.config.ts       # Playwright configuration
├── vitest.config.ts           # Vitest configuration
└── package.json
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env.local
# Add your GEMINI_API_KEY inside .env.local

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable | Required | Scope | Description |
| :--- | :--- | :--- | :--- |
| `GEMINI_API_KEY` | Yes (for live AI chat) | Server-only | Google Gemini API key read by `src/app/api/chat/route.ts` |

> **Security:** Never prefix secrets with `NEXT_PUBLIC_`, and never commit `.env.local` to Git.

## AI & API Integration

- **Endpoint:** `POST /api/chat` ([src/app/api/chat/route.ts](src/app/api/chat/route.ts))
- **Validation:** Request body is validated server-side with Zod (`prompt`, optional `model`, and bounded `history` array).
- **Prompt Engineering:** Injects a concise system instruction tailored to SaaS project management and analytics.
- **Error Handling:** Handles missing API keys (`500`), invalid JSON/schema (`400`), upstream Gemini API errors (status pass-through), and network failures (`502`). The UI exposes inline error bubbles with a **Retry** action.

## Testing & Quality Assurance

```bash
npm run typecheck   # TypeScript strict type checking
npm run lint        # ESLint checks
npm test            # Vitest unit & component tests
npm run test:e2e    # Playwright E2E tests (requires @playwright/test + browsers)
npm run build       # Production Next.js build
```

See [docs/TESTING_REPORT.md](docs/TESTING_REPORT.md) for the latest recorded results.

## Security & Accessibility

- Server-side API key isolation (never sent to client JS).
- HTTP security headers configured in `next.config.ts` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
- Server-side Zod input validation on `/api/chat`.
- Keyboard **Skip to main content** link and global `:focus-visible` outlines.
- Semantic HTML landmarks, ARIA labels on icon buttons/switches/modals, and responsive breakpoints for mobile, tablet, and desktop.

## Deployment

### Vercel (Recommended)

1. Push this repository to GitHub (confirm `.env.local` is ignored).
2. Import the repository in [Vercel](https://vercel.com).
3. Add `GEMINI_API_KEY` under **Project Settings → Environment Variables**.
4. Deploy — Vercel automatically runs `next build` for Next.js App Router apps.

## Documentation Index

- [Design System Guidelines](docs/DESIGN_SYSTEM.md)
- [AI-Assisted Development Documentation](docs/AI_DEVELOPMENT.md)
- [Testing Report](docs/TESTING_REPORT.md)
- [Demo & Presentation Script](docs/DEMO_SCRIPT.md)

## Known Limitations

- Authentication (`src/services/auth.service.ts`) and Projects/Analytics telemetry (`src/services/projects.service.ts`) use client-side `localStorage` and realistic mock data so the frontend can be evaluated immediately without provisioning a database. Replace these service boundaries with a real backend (e.g., Auth.js/Supabase + PostgreSQL) and server-side RBAC for multi-user production deployments.
- `next@15.3.3` should be upgraded to the latest patched 15.x release prior to public production hosting.
