"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BarChart3,
  Workflow,
  CreditCard,
  Settings,
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/workflows", label: "AI Workflows", icon: Workflow, badge: "6" },
  { href: "/billing", label: "Billing & Usage", icon: CreditCard },
  { href: "/settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onOpenCopilot: () => void;
}

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onOpenCopilot,
}: SidebarProps) {
  const pathname = usePathname();

  const content = (isMobile = false) => (
    <div className="flex h-full flex-col bg-[var(--sidebar-bg)] border-r border-[var(--border)]">
      {/* Brand header */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-[var(--border)]">
        <Link
          href="/"
          onClick={isMobile ? onCloseMobile : undefined}
          className={cn(
            "flex items-center gap-2.5 overflow-hidden",
            collapsed && !isMobile && "justify-center w-full"
          )}
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 text-white shadow-md shadow-indigo-500/25">
            <Sparkles className="h-4 w-4" />
          </div>
          {(!collapsed || isMobile) && (
            <div className="flex flex-col leading-none">
              <span className="text-sm font-bold tracking-tight text-[var(--fg)]">
                PulseAI
              </span>
              <span className="mt-0.5 text-[10px] font-medium text-[var(--muted-fg)]">
                Intelligence Cloud
              </span>
            </div>
          )}
        </Link>

        {isMobile ? (
          <button
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--fg)]"
            aria-label="Close navigation menu"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          !collapsed && (
            <button
              onClick={onToggleCollapse}
              className="rounded-lg p-1.5 text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--fg)] transition-colors cursor-pointer"
              aria-label="Collapse sidebar"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          )
        )}
      </div>

      {/* Expand button when collapsed */}
      {collapsed && !isMobile && (
        <div className="flex justify-center pt-3">
          <button
            onClick={onToggleCollapse}
            className="rounded-lg p-1.5 text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--fg)] transition-colors cursor-pointer"
            aria-label="Expand sidebar"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
        {(!collapsed || isMobile) && (
          <p className="px-2.5 pb-2 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-fg)]">
            Workspace
          </p>
        )}
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={isMobile ? onCloseMobile : undefined}
              title={collapsed && !isMobile ? item.label : undefined}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm font-medium transition-all duration-150",
                isActive
                  ? "bg-emerald-600/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300"
                  : "text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--fg)]",
                collapsed && !isMobile && "justify-center px-0"
              )}
            >
              <Icon
                className={cn(
                  "h-[18px] w-[18px] shrink-0 transition-colors",
                  isActive
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-[var(--muted-fg)] group-hover:text-[var(--fg)]"
                )}
              />
              {(!collapsed || isMobile) && (
                <>
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.badge && (
                    <Badge variant="indigo" className="px-1.5 py-0 text-[10px]">
                      {item.badge}
                    </Badge>
                  )}
                </>
              )}
            </Link>
          );
        })}
      </nav>

      {/* AI Copilot promo / usage meter */}
      <div className="p-3 border-t border-[var(--border)]">
        {!collapsed || isMobile ? (
          <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-indigo-500/10 via-violet-500/5 to-cyan-500/10 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--fg)]">
                AI Compute Quota
              </span>
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                71%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div className="h-full w-[71%] rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400" />
            </div>
            <p className="mt-2 text-[11px] text-[var(--muted-fg)]">
              1.42M / 2.0M actions used
            </p>
            <button
              onClick={() => {
                onCloseMobile();
                onOpenCopilot();
              }}
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-medium text-white shadow-sm shadow-indigo-500/20 hover:bg-emerald-500 transition-colors cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Open AI Copilot
            </button>
          </div>
        ) : (
          <button
            onClick={onOpenCopilot}
            title="Open AI Copilot"
            className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm hover:bg-emerald-500 transition-colors cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={cn(
          "hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block transition-[width] duration-200 ease-out",
          collapsed ? "lg:w-[76px]" : "lg:w-64"
        )}
      >
        {content(false)}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative h-full w-72 max-w-[85vw] shadow-2xl">
            {content(true)}
          </aside>
        </div>
      )}
    </>
  );
}
