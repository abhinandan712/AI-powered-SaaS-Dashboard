"use client";

import React from "react";
import { Plus, MessageSquare, Trash2, X } from "lucide-react";
import type { ChatSession } from "@/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ChatSidebarProps {
  sessions: ChatSession[];
  activeId: string;
  onSelect: (id: string) => void;
  onNewChat: () => void;
  onDelete: (id: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function ChatSidebar({
  sessions,
  activeId,
  onSelect,
  onNewChat,
  onDelete,
  mobileOpen,
  onCloseMobile,
}: ChatSidebarProps) {
  const inner = (
    <div className="flex h-full flex-col bg-[var(--card)] border-r border-[var(--border)]">
      <div className="flex items-center justify-between gap-2 p-3 border-b border-[var(--border)]">
        <Button
          onClick={() => {
            onNewChat();
            onCloseMobile();
          }}
          className="flex-1"
          size="sm"
        >
          <Plus className="h-3.5 w-3.5" />
          New Chat
        </Button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close chat history"
          className="lg:hidden rounded-lg p-1.5 text-[var(--muted-fg)] hover:bg-[var(--muted)]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-fg)]">
          Recent Chats
        </p>
        {sessions.map((s) => (
          <div
            key={s.id}
            className={cn(
              "group flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs cursor-pointer transition-colors",
              s.id === activeId
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 font-medium"
                : "text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--fg)]"
            )}
            onClick={() => {
              onSelect(s.id);
              onCloseMobile();
            }}
          >
            <MessageSquare className="h-3.5 w-3.5 shrink-0" />
            <span className="flex-1 truncate">{s.title}</span>
            {sessions.length > 1 && (
              <button
                type="button"
                aria-label={`Delete ${s.title}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(s.id);
                }}
                className="opacity-0 group-hover:opacity-100 rounded p-0.5 hover:text-rose-500 transition-opacity cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <div className="hidden lg:block w-64 shrink-0 h-full">{inner}</div>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative h-full w-72 max-w-[85vw] shadow-xl">
            {inner}
          </div>
        </div>
      )}
    </>
  );
}
