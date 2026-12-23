"use client";

import React, { useState } from "react";
import { Bot, Check, Copy, RotateCcw, User } from "lucide-react";
import { toast } from "sonner";
import type { ChatMessage } from "@/types";
import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  message: ChatMessage;
  onRetry?: () => void;
}

export function MessageBubble({ message, onRetry }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const handleCopy = () => {
    navigator.clipboard?.writeText(message.content);
    setCopied(true);
    toast.success("Response copied to clipboard");
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className={cn(
        "flex items-start gap-3",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
          isUser
            ? "bg-emerald-600 border-indigo-600 text-white"
            : message.error
            ? "bg-rose-500/10 border-rose-500/30 text-rose-500"
            : "bg-[var(--muted)] border-[var(--border)] text-emerald-600 dark:text-emerald-400"
        )}
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>

      <div
        className={cn(
          "max-w-[82%] space-y-1.5",
          isUser ? "items-end" : "items-start"
        )}
      >
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap",
            isUser
              ? "bg-emerald-600 text-white rounded-tr-sm"
              : message.error
              ? "bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 rounded-tl-sm"
              : "bg-[var(--card)] border border-[var(--border)] text-[var(--fg)] rounded-tl-sm"
          )}
        >
          {message.content}
        </div>

        <div
          className={cn(
            "flex items-center gap-2 px-1 text-[11px] text-[var(--muted-fg)]",
            isUser ? "justify-end" : "justify-start"
          )}
        >
          <span>{message.createdAt}</span>
          {!isUser && !message.error && (
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy response"
              className="inline-flex items-center gap-1 hover:text-[var(--fg)] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-500" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  Copy
                </>
              )}
            </button>
          )}
          {message.error && onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1 font-medium text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Retry
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
