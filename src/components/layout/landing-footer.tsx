import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { APP_NAME } from "@/constants/navigation";

export function LandingFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--card)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600 text-white">
                <Sparkles className="h-3.5 w-3.5" />
              </div>
              <span className="text-sm font-bold text-[var(--fg)]">
                {APP_NAME}
              </span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-[var(--muted-fg)]">
              The unified workspace for AI assistants, project operations, and
              product analytics.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg)]">
              Product
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[var(--muted-fg)]">
              <li>
                <Link href="/dashboard" className="hover:text-[var(--fg)]">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/assistant" className="hover:text-[var(--fg)]">
                  AI Assistant
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[var(--fg)]">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/analytics" className="hover:text-[var(--fg)]">
                  Analytics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg)]">
              Company
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[var(--muted-fg)]">
              <li>
                <a href="#features" className="hover:text-[var(--fg)]">
                  Features
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[var(--fg)]">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[var(--fg)]">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[var(--fg)]">
                  Customers
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg)]">
              Account
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[var(--muted-fg)]">
              <li>
                <Link href="/login" className="hover:text-[var(--fg)]">
                  Log in
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-[var(--fg)]">
                  Create account
                </Link>
              </li>
              <li>
                <Link
                  href="/forgot-password"
                  className="hover:text-[var(--fg)]"
                >
                  Reset password
                </Link>
              </li>
              <li>
                <Link href="/settings" className="hover:text-[var(--fg)]">
                  Settings
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted-fg)]">
          <p>&copy; 2026 {APP_NAME}. All rights reserved.</p>
          <p>Built with Next.js, TypeScript, Tailwind CSS &amp; Recharts.</p>
        </div>
      </div>
    </footer>
  );
}
