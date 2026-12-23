# AI-Assisted Development Documentation

This document explains how AI coding assistants, prompt engineering, and human review were used responsibly while building and hardening **PulseAI**.

---

## 1. Development Workflow

1. **Planning & Architecture:** Designed a Next.js 15 App Router architecture with route groups separating public pages from the protected `(app)` workspace shell and isolated backend repositories (`users-store.ts`, `projects-store.ts`).
2. **Design System:** Established the **Emerald Slate & Warm Alabaster / Obsidian Pine** identity with paired Google Fonts (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`) and accessible focus rings.
3. **Iterative Feature Engineering:** Built real server-side auth (`crypto.scrypt` + HMAC-SHA256 `HttpOnly` cookies), backend REST APIs (`/api/projects`, `/api/analytics`), and live Gemini SSE streaming (`/api/chat`).
4. **Security & Code Review Audits:**
   - Upgraded `next` from `15.3.3` to `15.5.31` to patch critical `CVE-2025-66478`.
   - Enforced `SESSION_SECRET` in production instead of allowing a silent fallback.
   - Added Content-Security-Policy and standard security headers in `next.config.ts`.
   - Removed misleading non-Gemini model labels (`GPT-4o`, `Claude`, `Llama`) so the model selector strictly reflects live Gemini model IDs (`gemini-2.5-flash`, `gemini-2.5-pro`, `gemini-2.0-flash`).
   - Removed unused legacy components and `src/data/mock-data.ts`.
5. **Automated Verification:** Verified every milestone with `tsc --noEmit`, `eslint`, **Vitest** (7 suites, 24 tests), **Playwright E2E**, and `next build`.

---

## 2. Streaming Prompt Engineering (`/api/chat`)

The streaming endpoint calls Gemini's `streamGenerateContent?alt=sse` API with:
- A focused `system_instruction` keeping responses concise and SaaS-relevant.
- Bounded multi-turn history (`slice(-10)`) to manage token usage and latency.
- Zod validation (`prompt` max 4,000 chars, bounded history length).
- Per-user rate limiting (20 requests/minute) and explicit `429` quota messages.
- Client-side `AbortController` support so users can stop streaming mid-response.

---

## 3. Example Prompts Used During Development

- *"Audit and upgrade this Next.js repo: patch CVE-2025-66478, add scrypt password hashing, signed HttpOnly cookies, and enforce 401 authorization on all protected API routes."*
- *"Upgrade `/api/chat` from JSON `generateContent` to SSE `streamGenerateContent` with `AbortController` Stop support and align the model selector to real Gemini models."*
- *"Expand Vitest tests for session signing, password hashing, and API route auth, plus Playwright E2E covering auth, CRUD, and responsive screenshots."*
