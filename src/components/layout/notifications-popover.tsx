"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  Check,
  Sparkles,
  CreditCard,
  Cpu,
  ArrowRight,
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import {
  INITIAL_NOTIFICATIONS,
  type NotificationItem,
} from "@/constants/notifications";
import { Modal } from "@/components/ui/modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NOTIFICATION_META: Record<
  NotificationItem["type"],
  { label: string; route: string; actionLabel: string; details: string }
> = {
  ai: {
    label: "AI Intelligence",
    route: "/analytics",
    actionLabel: "Open Analytics",
    details:
      "The predictive revenue model re-evaluated trailing 30-day workspace activity, seat expansions, and conversion velocity. View the full trend line and model breakdown on the Analytics page.",
  },
  system: {
    label: "System",
    route: "/projects",
    actionLabel: "View Projects",
    details:
      "Cumulative automated AI requests across your active workspace projects passed the 1.4M milestone for this billing cycle with 99.4% overall success rate and normal latency bounds.",
  },
  billing: {
    label: "Billing",
    route: "/settings",
    actionLabel: "Open Settings",
    details:
      "Your subscription renewal charge succeeded without issues. A receipt is recorded for your workspace billing history. You can manage account and notification settings anytime.",
  },
};

export function NotificationsPopover() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [selected, setSelected] = useState<NotificationItem | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  const unreadCount = items.filter((n) => n.unread).length;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })));
    toast.success("All notifications marked as read");
  };

  const handleNotificationClick = (notification: NotificationItem) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === notification.id ? { ...item, unread: false } : item
      )
    );
    setOpen(false);
    setSelected({ ...notification, unread: false });
  };

  const getIcon = (type: NotificationItem["type"]) => {
    if (type === "ai") return <Sparkles className="h-4 w-4 text-emerald-500" />;
    if (type === "billing")
      return <CreditCard className="h-4 w-4 text-teal-500" />;
    return <Cpu className="h-4 w-4 text-cyan-500" />;
  };

  const selectedMeta = selected ? NOTIFICATION_META[selected.type] : null;

  return (
    <>
      <div className="relative" ref={ref}>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label="Open notifications"
          aria-expanded={open}
          aria-haspopup="menu"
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
          <div
            role="menu"
            aria-label="Notifications"
            className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-2xl z-50 overflow-hidden animate-slide-up"
          >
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
                  type="button"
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
                  type="button"
                  role="menuitem"
                  key={n.id}
                  onClick={() => handleNotificationClick(n)}
                  className={cn(
                    "flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--muted)] cursor-pointer",
                    n.unread && "bg-emerald-500/[0.05]"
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
                    <span
                      aria-label="Unread"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-500"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="border-t border-[var(--border)] px-4 py-2.5 bg-[var(--muted)]/40">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  router.push("/settings");
                }}
                className="flex w-full items-center justify-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
              >
                Notification preferences
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Notification Detail Modal */}
      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? "Notification Details"}
        className="max-w-md"
      >
        {selected && selectedMeta && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--muted)]">
                  {getIcon(selected.type)}
                </div>
                <Badge variant="indigo">{selectedMeta.label}</Badge>
              </div>
              <span className="inline-flex items-center gap-1 text-xs text-[var(--muted-fg)]">
                <Clock className="h-3.5 w-3.5" />
                {selected.time}
              </span>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--muted)]/40 p-4 space-y-2">
              <p className="text-sm font-medium text-[var(--fg)] leading-relaxed">
                {selected.description}
              </p>
              <p className="text-xs text-[var(--muted-fg)] leading-relaxed">
                {selectedMeta.details}
              </p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--border)]">
              <Button variant="secondary" onClick={() => setSelected(null)}>
                Close
              </Button>
              <Button
                onClick={() => {
                  const target = selectedMeta.route;
                  setSelected(null);
                  router.push(target);
                }}
              >
                {selectedMeta.actionLabel}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
