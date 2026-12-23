"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  MessageSquare,
  FolderKanban,
  BarChart3,
  Settings,
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
  X,
  LogOut,
} from "lucide-react";
import { APP_NAME, DASHBOARD_NAV } from "@/constants/navigation";
import { clearSession } from "@/services/auth.service";
import { cn } from "@/lib/utils";

const ICONS = {
  dashboard: LayoutDashboard,
  assistant: MessageSquare,
  projects: FolderKanban,
  analytics: BarChart3,
  settings: Settings,
};

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function DashboardSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const pathname = usePathname();

  const renderContent = (isMobile = false) => (
    <div className="flex h-full flex-col border-r border-[var(--border)] bg-[var(--sidebar-bg)]">
      {/* Brand */}
      <div className="flex h-16 items-center justify-between border-b border-[var(--border)] px-4">
        <Link
          href="/dashboard"
          onClick={isMobile ? onCloseMobile : undefined}
          className={cn(
            "flex items-center gap-2.5 overflow-hidden",
            collapsed && !isMobile && "w-full justify-center"
          )}
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-sm">
            <Sparkles className="h-4 w-4" />
          </div>
          {(!collapsed || isMobile) && (
            <span className="text-sm font-bold tracking-tight text-[var(--fg)]">
              {APP_NAME}
            </span>
          )}
        </Link>

        {isMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="rounded-lg p-1.5 text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          !collapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Collapse sidebar"
              className="rounded-lg p-1.5 text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          )
        )}
      </div>

      {collapsed && !isMobile && (
        <div className="flex justify-center pt-3">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            className="rounded-lg p-1.5 text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Navigation links */}
      <nav
        className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
        aria-label="Workspace navigation"
      >
        {(!collapsed || isMobile) && (
          <p className="px-2.5 pb-2 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-fg)]">
            Workspace
          </p>
        )}
        {DASHBOARD_NAV.map((item) => {
          const Icon = ICONS[item.icon];
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={isMobile ? onCloseMobile : undefined}
              title={collapsed && !isMobile ? item.label : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300"
                  : "text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--fg)]",
                collapsed && !isMobile && "justify-center px-0"
              )}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
              {(!collapsed || isMobile) && (
                <span className="truncate">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer / Back to site */}
      <div className="border-t border-[var(--border)] p-3 space-y-2">
        {(!collapsed || isMobile) && (
          <div className="rounded-xl border border-[var(--border)] bg-[var(--muted)]/60 p-3">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-medium text-[var(--fg)]">AI Quota</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                71%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <div className="h-full w-[71%] rounded-full bg-emerald-600" />
            </div>
            <p className="mt-1.5 text-[10px] text-[var(--muted-fg)]">
              142.5K / 200K requests
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={async () => {
            await clearSession();
            window.location.href = "/";
          }}
          title={collapsed && !isMobile ? "Sign out" : undefined}
          className={cn(
            "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--fg)] transition-colors cursor-pointer",
            collapsed && !isMobile && "justify-center px-0"
          )}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {(!collapsed || isMobile) && <span>Sign out / Home</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={cn(
          "hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block transition-[width] duration-200",
          collapsed ? "lg:w-[72px]" : "lg:w-60"
        )}
      >
        {renderContent(false)}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative h-full w-64 max-w-[82vw] shadow-xl">
            {renderContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
