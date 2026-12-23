"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  FolderKanban,
  ShieldCheck,
  Sparkles,
  Zap,
  Quote,
} from "lucide-react";
import { LandingNavbar } from "@/components/layout/landing-navbar";
import { LandingFooter } from "@/components/layout/landing-footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const FEATURES = [
  {
    icon: Bot,
    title: "Built-in AI Assistant",
    description:
      "Converse with a dedicated workspace assistant featuring chat history, suggested prompts, and a clean API adapter ready for production models.",
  },
  {
    icon: FolderKanban,
    title: "Project Organization",
    description:
      "Create, edit, filter, sort, and paginate AI initiatives in card or table layouts with persistent local state.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description:
      "Monitor monthly AI request volume, latency, success rates, and team activity with responsive Recharts visualizations.",
  },
  {
    icon: Zap,
    title: "Fast & Keyboard-Friendly",
    description:
      "Subtle motion, accessible labels, instant client-side filtering, and responsive navigation built for speed.",
  },
  {
    icon: ShieldCheck,
    title: "Validated Workflows",
    description:
      "Every authentication, project, and settings form uses React Hook Form and Zod schemas for reliable input validation.",
  },
  {
    icon: Sparkles,
    title: "Light & Dark Workspace",
    description:
      "Designed with crisp contrast, refined borders, and consistent spacing inspired by Linear, Vercel, and Notion.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Set up your workspace",
    description:
      "Create an account, pick your theme preference, and organize your team's AI initiatives in minutes.",
  },
  {
    step: "02",
    title: "Connect & prompt AI",
    description:
      "Use the AI Assistant to draft updates, summarize projects, and plug in your preferred Generative AI API endpoint.",
  },
  {
    step: "03",
    title: "Track performance",
    description:
      "Review interactive analytics charts for request volume, latency trends, and project progress from one view.",
  },
];

const PRICING = [
  {
    name: "Starter",
    price: "$0",
    period: "/ month",
    description: "Explore the workspace and test AI workflows.",
    features: [
      "Up to 3 active projects",
      "5,000 AI requests / month",
      "Core analytics charts",
      "Community support",
    ],
    cta: "Start for free",
    href: "/register",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$39",
    period: "/ month",
    description: "Everything growing product teams need to ship with AI.",
    features: [
      "Unlimited projects",
      "150,000 AI requests / month",
      "Full analytics & latency insights",
      "Priority email support",
    ],
    cta: "Start Pro trial",
    href: "/register",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$149",
    period: "/ month",
    description: "Advanced security, custom limits, and dedicated support.",
    features: [
      "Custom request quotas",
      "Bring your own AI API keys",
      "Role-based access controls",
      "Dedicated onboarding engineer",
    ],
    cta: "Contact sales",
    href: "/register",
    highlighted: false,
  },
];

const TESTIMONIALS = [
  {
    quote:
      "PulseAI gave our product team one calm, uncluttered place to track every AI workflow and evaluate latency without juggling spreadsheets.",
    author: "Ananya Rao",
    role: "VP of Product, Northstar Labs",
  },
  {
    quote:
      "The interface feels as fast and considered as Linear. Connecting our backend inference endpoint took less than an afternoon.",
    author: "Marcus Lindqvist",
    role: "Staff Engineer, Veloce Cloud",
  },
  {
    quote:
      "Finally an AI dashboard that prioritizes clarity over flashy gimmicks. Our leadership reviews run twice as fast now.",
    author: "Claire Bennett",
    role: "Head of Operations, Meridian",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      <LandingNavbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--card)]">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="mx-auto max-w-3xl"
            >
              <Badge variant="indigo" className="mb-5 px-3 py-1">
                <Sparkles className="h-3 w-3" />
                Modern AI Workspace for SaaS Teams
              </Badge>

              <h1 className="text-4xl font-bold tracking-tight text-[var(--fg)] sm:text-5xl lg:text-6xl leading-[1.1]">
                Manage AI tools, projects, and analytics in one place
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-[var(--muted-fg)] leading-relaxed">
                PulseAI brings together an interactive AI assistant, structured
                project management, and real-time usage analytics inside a fast,
                professional interface built for modern software teams.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link href="/register">
                  <Button size="lg" className="w-full sm:w-auto px-6">
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full sm:w-auto px-6"
                  >
                    Log in
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button
                    variant="ghost"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Live Demo Dashboard
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Clean Product Preview Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
              className="mx-auto mt-14 max-w-5xl rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3 sm:p-4 shadow-lg"
            >
              <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-6 text-left">
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-xs font-medium text-[var(--muted-fg)]">
                      pulseai.app/dashboard
                    </span>
                  </div>
                  <Badge variant="success">System Healthy</Badge>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                    <p className="text-xs text-[var(--muted-fg)]">
                      Total Projects
                    </p>
                    <p className="mt-1 text-2xl font-bold text-[var(--fg)]">
                      8
                    </p>
                    <p className="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      +2 this month
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                    <p className="text-xs text-[var(--muted-fg)]">
                      AI Requests
                    </p>
                    <p className="mt-1 text-2xl font-bold text-[var(--fg)]">
                      142,540
                    </p>
                    <p className="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      +20.1% vs last month
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                    <p className="text-xs text-[var(--muted-fg)]">
                      Avg. Response Time
                    </p>
                    <p className="mt-1 text-2xl font-bold text-[var(--fg)]">
                      268 ms
                    </p>
                    <p className="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      -14% faster
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[var(--fg)]">
              Everything you need to run AI operations
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--muted-fg)]">
              Thoughtfully engineered components that keep your workspace organized, fast, and maintainable.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <Card
                  key={f.title}
                  className="p-6 hover:border-emerald-500/40 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[var(--fg)]">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted-fg)]">
                    {f.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="border-y border-[var(--border)] bg-[var(--card)]"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-[var(--fg)]">
                How it works
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[var(--muted-fg)]">
                Go from idea to monitored AI workspace in three straightforward steps.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {STEPS.map((s) => (
                <div key={s.step} className="relative">
                  <span className="text-3xl font-bold tracking-tight text-emerald-600/30 dark:text-emerald-400/40">
                    {s.step}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-[var(--fg)]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted-fg)]">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[var(--fg)]">
              Simple, transparent pricing
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--muted-fg)]">
              Start free and scale effortlessly as your AI usage grows.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PRICING.map((plan) => (
              <Card
                key={plan.name}
                className={
                  plan.highlighted
                    ? "flex flex-col p-6 border-emerald-500 ring-1 ring-emerald-500/30 shadow-md"
                    : "flex flex-col p-6"
                }
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-[var(--fg)]">
                    {plan.name}
                  </h3>
                  {plan.highlighted && <Badge variant="indigo">Popular</Badge>}
                </div>
                <p className="mt-2 text-xs text-[var(--muted-fg)]">
                  {plan.description}
                </p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-[var(--fg)]">
                    {plan.price}
                  </span>
                  <span className="text-xs text-[var(--muted-fg)]">
                    {plan.period}
                  </span>
                </div>
                <ul className="mt-6 flex-1 space-y-2.5 text-sm text-[var(--fg)]">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      {feat}
                    </li>
                  ))}
                </ul>
                <Link href={plan.href} className="mt-6 block">
                  <Button
                    variant={plan.highlighted ? "primary" : "secondary"}
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section
          id="testimonials"
          className="border-t border-[var(--border)] bg-[var(--card)]"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-[var(--fg)]">
                Trusted by product-focused teams
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <Card key={t.author} className="p-6 flex flex-col justify-between">
                  <div>
                    <Quote className="h-5 w-5 text-emerald-500/60" />
                    <p className="mt-3 text-sm leading-relaxed text-[var(--fg)]">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[var(--border)] pt-4">
                    <p className="text-sm font-semibold text-[var(--fg)]">
                      {t.author}
                    </p>
                    <p className="text-xs text-[var(--muted-fg)]">{t.role}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
