# AI-Assisted Development Documentation

This document summarizes how AI coding assistants and prompt engineering were used responsibly throughout the design and implementation of **PulseAI**.

---

## 1. AI-Assisted Engineering Workflow

1. **Architecture & Planning:** Defined the Next.js 15 App Router structure using route groups (`(app)`) to cleanly separate public pages (Landing, Auth) from the authenticated workspace shell (Dashboard, AI Assistant, Projects, Analytics, Settings).
2. **Design System Iteration:** Started with a standard SaaS layout, then refined it into a cohesive **Emerald Slate & Warm Alabaster / Obsidian Pine** identity with CSS tokens and paired Google fonts.
3. **Incremental Feature Building:** Implemented services (`src/services/`), Zod schemas (`src/lib/validations.ts`), reusable UI primitives (`src/components/ui/`), and interactive views in modular slices.
4. **Code Review & Security Hardening:**
   - Moved the Gemini API key into server-side `.env.local` and added `.gitignore` rules so secrets are never committed or exposed in client bundles.
   - Added Zod payload validation in `POST /api/chat` and HTTP security headers in `next.config.ts`.
   - Removed hardcoded demo user credentials so sign-in handles manual accounts cleanly.
5. **Automated Verification:** Verified every milestone with `tsc --noEmit`, `eslint`, `vitest`, and `next build`.

---

## 2. Example Engineering Prompts Used

| Stage | Prompt Pattern | Outcome |
| :--- | :--- | :--- |
| Architecture | *"Build a modern, responsive AI-powered SaaS dashboard using Next.js App Router, React, TypeScript, and Tailwind CSS with separate service boundaries."* | Modular folder layout (`app`, `components`, `services`, `lib`, `types`, `constants`). |
| Forms & Validation | *"Use React Hook Form and Zod for login, register, forgot password, project CRUD, and settings forms with clear inline errors."* | Centralized schemas in `src/lib/validations.ts` reused across pages and tests. |
| Design System | *"Define a distinct visual identity with light/dark mode tokens, typography hierarchy, reusable UI components, and accessibility best practices."* | Emerald Slate / Obsidian Pine tokens, Plus Jakarta Sans + Inter + JetBrains Mono, skip-link, `:focus-visible`. |
| AI Integration | *"Integrate the Gemini API through a server-side Next.js route handler with multi-turn history and error/retry states."* | `src/app/api/chat/route.ts` calling Gemini `generateContent` with Zod validation and latency tracking. |
| QA & CI | *"Add Vitest + React Testing Library tests, Playwright E2E specs, and a GitHub Actions CI workflow."* | Automated quality gates verifying typecheck, lint, tests, and production build. |

---

## 3. Prompt Engineering in the Product (`/api/chat`)

The AI Assistant sends a structured `system_instruction` alongside up to 10 recent conversation turns:

```text
You are PulseAI, a helpful, concise, and professional AI assistant inside
a SaaS dashboard for project management and analytics.
```

Why this works well:
- Keeps responses focused on the SaaS workspace domain.
- Bounds context length (`slice(-10)`) to manage token spend and response latency.
- Validates input length (`<= 4,000` chars) with Zod before invoking the upstream API.

---

## 4. Human Review & Improvements Made

- Replaced stale `.next/types` artifacts after refactoring routes into the `(app)` route group.
- Replaced mock hardcoded login user details with flexible manual registration/sign-in flow.
- Fixed the "No account found" friction on `/login` so local testers can sign in immediately or register and verify passwords.
- Added explicit security headers in `next.config.ts` and `.env.example` template for safe sharing.
