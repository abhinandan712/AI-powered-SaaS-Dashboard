# PulseAI — Project Demonstration & Walkthrough Script

Recommended recording length: **4–6 minutes**.

---

## 1. Introduction (0:00 – 0:45)
- Introduce **PulseAI**: an AI-powered SaaS dashboard built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Recharts, Zod, and the Google Gemini API.
- Briefly highlight the design identity (Emerald Slate & Warm Alabaster / Obsidian Pine) and toggle Light / Dark mode on the landing page.

## 2. Landing Page & Auth Flow (0:45 – 1:45)
- Scroll through `/`: Hero, Features, How It Works, Pricing, Testimonials, and Footer.
- Navigate to `/login`, trigger Zod validation errors by submitting empty, then sign in with a valid email/password.
- Briefly show `/register` and `/forgot-password` validation.

## 3. Dashboard Overview (1:45 – 2:30)
- Show the collapsible sidebar (and resize viewport to demonstrate mobile drawer responsiveness).
- Walk through KPI cards, interactive Recharts Area/Bar charts, recent activity feed, and quick actions.

## 4. AI Assistant & Gemini API Integration (2:30 – 3:45)
- Open `/assistant`.
- Start a new chat, click a suggested prompt, and show the live response from `POST /api/chat`.
- Copy a response, show the chat history sidebar, and highlight how `GEMINI_API_KEY` stays strictly server-side inside `.env.local`.

## 5. Projects CRUD & Analytics (3:45 – 4:45)
- Open `/projects`: create a new project (show Zod validation), edit it, switch between Cards and Table views, search, filter by status, sort, paginate, and delete with confirmation modal.
- Open `/analytics`: hover over line and bar charts to display tooltips and model breakdown metrics.

## 6. Settings, Code Quality & Deployment (4:45 – 5:30)
- Open `/settings`: show profile form, theme toggle, notification switches, and password validation.
- Briefly show `src/services/`, `src/app/api/chat/route.ts`, `.github/workflows/ci.yml`, and test results from `npm test` and `npm run build`.
