"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  LayoutDashboard,
  BarChart3,
  Workflow,
  CreditCard,
  Settings,
  Sparkles,
  SunMoon,
  ArrowRight,
} from "lucide-react";
import { useTheme } from "@/components/theme-provider";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenCopilot: (initialPrompt?: string) => void;
}

interface CommandItem {
  id: string;
  label: string;
  group: "Navigation" | "AI Quick Prompts" | "Preferences";
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onOpenCopilot,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { toggleTheme } = useTheme();

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "nav-overview",
        label: "Go to Overview Dashboard",
        group: "Navigation",
        icon: <LayoutDashboard className="h-4 w-4" />,
        action: () => {
          router.push("/");
          onClose();
        },
      },
      {
        id: "nav-analytics",
        label: "Go to Revenue & AI Analytics",
        group: "Navigation",
        icon: <BarChart3 className="h-4 w-4" />,
        action: () => {
          router.push("/analytics");
          onClose();
        },
      },
      {
        id: "nav-workflows",
        label: "Go to AI Workflows",
        group: "Navigation",
        icon: <Workflow className="h-4 w-4" />,
        action: () => {
          router.push("/workflows");
          onClose();
        },
      },
      {
        id: "nav-billing",
        label: "Go to Billing & Usage",
        group: "Navigation",
        icon: <CreditCard className="h-4 w-4" />,
        action: () => {
          router.push("/billing");
          onClose();
        },
      },
      {
        id: "nav-settings",
        label: "Go to Workspace Settings",
        group: "Navigation",
        icon: <Settings className="h-4 w-4" />,
        action: () => {
          router.push("/settings");
          onClose();
        },
      },
      {
        id: "ai-forecast",
        label: "Ask AI: Summarize Q4 revenue forecast",
        group: "AI Quick Prompts",
        icon: <Sparkles className="h-4 w-4 text-emerald-500" />,
        action: () => {
          onClose();
          onOpenCopilot("Summarize Q4 revenue forecast");
        },
      },
      {
        id: "ai-churn",
        label: "Ask AI: Which accounts are at churn risk?",
        group: "AI Quick Prompts",
        icon: <Sparkles className="h-4 w-4 text-emerald-500" />,
        action: () => {
          onClose();
          onOpenCopilot("Which accounts are at churn risk?");
        },
      },
      {
        id: "ai-cost",
        label: "Ask AI: How can we reduce AI token costs?",
        group: "AI Quick Prompts",
        icon: <Sparkles className="h-4 w-4 text-emerald-500" />,
        action: () => {
          onClose();
          onOpenCopilot("How can we reduce AI token costs?");
        },
      },
      {
        id: "pref-theme",
        label: "Toggle Light / Dark Theme",
        group: "Preferences",
        icon: <SunMoon className="h-4 w-4" />,
        action: () => {
          toggleTheme();
          onClose();
        },
      },
    ],
    [router, onClose, onOpenCopilot, toggleTheme]
  );

  const filtered = useMemo(() => {
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  if (!open) return null;

  const groups = ["Navigation", "AI Quick Prompts", "Preferences"] as const;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4">
      <div
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative w-full max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-2xl overflow-hidden animate-slide-up">
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <Search className="h-4 w-4 text-[var(--muted-fg)]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or ask PulseAI..."
            className="flex-1 bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--muted-fg)] focus:outline-none"
          />
          <kbd className="rounded-md border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--muted-fg)]">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-xs text-[var(--muted-fg)]">
                No matching commands.
              </p>
              <button
                onClick={() => {
                  onClose();
                  onOpenCopilot(query);
                }}
                className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-500 cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Ask AI: &ldquo;{query}&rdquo;
              </button>
            </div>
          ) : (
            groups.map((group) => {
              const groupItems = filtered.filter((i) => i.group === group);
              if (!groupItems.length) return null;
              return (
                <div key={group} className="mb-2 last:mb-0">
                  <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-fg)]">
                    {group}
                  </p>
                  {groupItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={item.action}
                      className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm text-[var(--fg)] hover:bg-[var(--muted)] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className="text-[var(--muted-fg)]">
                          {item.icon}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--muted-fg)] opacity-60" />
                    </button>
                  ))}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
