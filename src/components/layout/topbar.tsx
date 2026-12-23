"use client";

import React from "react";
import { Menu, Search, Sparkles, Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { NotificationsPopover } from "./notifications-popover";

interface TopbarProps {
  onOpenMobileMenu: () => void;
  onOpenCommandPalette: () => void;
  onOpenCopilot: () => void;
}

export function Topbar({
  onOpenMobileMenu,
  onOpenCommandPalette,
  onOpenCopilot,
}: TopbarProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="glass-topbar sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-[var(--border)] px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <button
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--fg)] lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>

        {/* Global Search / Command Palette Trigger */}
        <button
          onClick={onOpenCommandPalette}
          className="group flex h-9 w-full max-w-md items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 text-xs text-[var(--muted-fg)] hover:border-emerald-500/40 hover:text-[var(--fg)] transition-all cursor-pointer"
        >
          <Search className="h-3.5 w-3.5 shrink-0 text-[var(--muted-fg)] group-hover:text-emerald-500 transition-colors" />
          <span className="flex-1 truncate text-left">
            Search metrics, workflows, or ask AI...
          </span>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded-md border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--muted-fg)]">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <button
          onClick={onOpenCopilot}
          className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-3.5 text-xs font-medium text-white shadow-sm shadow-indigo-500/25 hover:from-indigo-500 hover:to-violet-500 transition-all cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Ask AI
        </button>

        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--muted-fg)] hover:text-[var(--fg)] hover:bg-[var(--muted)] transition-colors cursor-pointer"
        >
          {theme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </button>

        <NotificationsPopover />

        <div className="hidden sm:flex items-center gap-2.5 pl-2 border-l border-[var(--border)]">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 text-xs font-semibold text-white ring-2 ring-emerald-500/20">
            MP
          </div>
          <div className="hidden md:flex flex-col leading-tight">
            <span className="text-xs font-semibold text-[var(--fg)]">
              Maya Patel
            </span>
            <span className="text-[10px] text-[var(--muted-fg)]">
              Scale Plan
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
