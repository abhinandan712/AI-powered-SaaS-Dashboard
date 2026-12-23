"use client";

import React, { useState, useRef, useEffect } from "react";
import { Bell, Check, Sparkles, CreditCard, Cpu } from "lucide-react";
import { INITIAL_NOTIFICATIONS, type NotificationItem } from "@/data/mock-data";
import { cn } from "@/lib/utils";

export function NotificationsPopover() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const ref = useRef<HTMLDivElement>(null);

  const unreadCount = items.filter((n) => n.unread).length;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const getIcon = (type: NotificationItem["type"]) => {
    if (type === "ai") return <Sparkles className="h-3.5 w-3.5 text-emerald-500" />;
    if (type === "billing") return <CreditCard className="h-3.5 w-3.5 text-emerald-500" />;
    return <Cpu className="h-3.5 w-3.5 text-cyan-500" />;
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Open notifications"
        className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--muted-fg)] hover:text-[var(--fg)] hover:bg-[var(--muted)] transition-colors cursor-pointer"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-semibold text-white ring-2 ring-[var(--bg)]">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-2xl z-50 overflow-hidden animate-slide-up">
          <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-[var(--fg)]">
                Notifications
              </span>
              {unreadCount > 0 && (
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                  {unreadCount} new
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                className="flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
              >
                <Check className="h-3 w-3" />
                Mark all read
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-[var(--border)]">
            {items.map((n) => (
              <button
                key={n.id}
                onClick={() =>
                  setItems((prev) =>
                    prev.map((item) =>
                      item.id === n.id ? { ...item, unread: false } : item
                    )
                  )
                }
                className={cn(
                  "flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--muted)] cursor-pointer",
                  n.unread && "bg-emerald-500/[0.04]"
                )}
              >
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--muted)] border border-[var(--border)]">
                  {getIcon(n.type)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-xs font-semibold text-[var(--fg)]">
                      {n.title}
                    </p>
                    <span className="shrink-0 text-[10px] text-[var(--muted-fg)]">
                      {n.time}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--muted-fg)] leading-relaxed">
                    {n.description}
                  </p>
                </div>
                {n.unread && (
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
