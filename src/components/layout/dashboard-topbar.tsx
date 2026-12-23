"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Sun, Moon, MessageSquare } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { getStoredSession, type AuthSession } from "@/services/auth.service";
import { NotificationsPopover } from "./notifications-popover";
import { Button } from "@/components/ui/button";

interface TopbarProps {
  onOpenMobileMenu: () => void;
}

function getInitials(name?: string) {
  if (!name) return "U";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function DashboardTopbar({ onOpenMobileMenu }: TopbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [session, setSession] = useState<AuthSession | null>(null);

  useEffect(() => {
    setSession(getStoredSession());
  }, []);

  return (
    <header className="glass-topbar sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-[var(--border)] px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--fg)] lg:hidden cursor-pointer"
        >
          <Menu className="h-4 w-4" />
        </button>
        <span className="hidden sm:inline text-xs font-medium text-[var(--muted-fg)]">
          Workspace /{" "}
          <span className="text-[var(--fg)]">PulseAI Production</span>
        </span>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5">
        <Link href="/assistant" className="hidden sm:block">
          <Button variant="secondary" size="sm">
            <MessageSquare className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            AI Assistant
          </Button>
        </Link>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--muted-fg)] hover:text-[var(--fg)] transition-colors cursor-pointer"
        >
          {theme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </button>

        <NotificationsPopover />

        <Link
          href="/settings"
          aria-label="User profile settings"
          className="flex items-center gap-2 pl-2 border-l border-[var(--border)]"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-xs font-semibold text-white">
            {getInitials(session?.name)}
          </div>
          <div className="hidden md:flex flex-col leading-tight">
            <span className="text-xs font-semibold text-[var(--fg)]">
              {session?.name ?? "Account"}
            </span>
            <span className="text-[10px] text-[var(--muted-fg)]">
              {session?.role ?? "Guest"}
            </span>
          </div>
        </Link>
      </div>
    </header>
  );
}
