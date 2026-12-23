"use client";

import React, { useEffect, useRef, useState } from "react";
import { Sparkles, X, Send, RotateCcw, ArrowUpRight } from "lucide-react";
import { generateAIResponse, type CopilotResponse, cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  metrics?: CopilotResponse["metrics"];
  suggestion?: string;
}

const SUGGESTIONS = [
  "Summarize Q4 revenue forecast",
  "Which accounts are at churn risk?",
  "How can we reduce AI token costs?",
  "Generate executive pulse brief",
];

const INITIAL_MESSAGES: Message[] = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Hi Maya! I'm PulseAI Copilot, connected to your live MRR, retention, and inference telemetry. Ask me anything about your workspace performance.",
    metrics: [
      { label: "MRR", value: "$148.4K", delta: "+18.4%", positive: true },
      { label: "Workspaces", value: "2,841", delta: "+14.2%", positive: true },
      { label: "Health", value: "88/100", delta: "Strong", positive: true },
    ],
  },
];

interface CopilotDrawerProps {
  open: boolean;
  onClose: () => void;
  pendingPrompt?: string | null;
  onClearPendingPrompt: () => void;
}

export function CopilotDrawer({
  open,
  onClose,
  pendingPrompt,
  onClearPendingPrompt,
}: CopilotDrawerProps) {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const sendPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setThinking(true);

    setTimeout(() => {
      const response = generateAIResponse(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: response.content,
          metrics: response.metrics,
          suggestion: response.suggestion,
        },
      ]);
      setThinking(false);
    }, 520);
  };

  useEffect(() => {
    if (open && pendingPrompt) {
      sendPrompt(pendingPrompt);
      onClearPendingPrompt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, pendingPrompt]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, thinking]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-slate-950/50 backdrop-blur-xs"
        onClick={onClose}
      />

      <aside className="relative flex h-full w-full max-w-md flex-col border-l border-[var(--border)] bg-[var(--card)] shadow-2xl animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 text-white shadow-sm">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[var(--fg)]">
                PulseAI Copilot
              </h2>
              <p className="flex items-center gap-1.5 text-[11px] text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ai-pulse" />
                Live telemetry connected
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setMessages(INITIAL_MESSAGES)}
              title="Reset conversation"
              className="rounded-lg p-1.5 text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              onClick={onClose}
              aria-label="Close AI Copilot"
              className="rounded-lg p-1.5 text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="flex-1 space-y-4 overflow-y-auto px-5 py-4"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex flex-col gap-2",
                msg.role === "user" ? "items-end" : "items-start"
              )}
            >
              <div
                className={cn(
                  "max-w-[92%] rounded-2xl px-4 py-3 text-xs leading-relaxed",
                  msg.role === "user"
                    ? "bg-emerald-600 text-white rounded-br-sm"
                    : "bg-[var(--muted)] text-[var(--fg)] border border-[var(--border)] rounded-bl-sm"
                )}
              >
                {msg.content}

                {msg.metrics && (
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {msg.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-2"
                      >
                        <p className="text-[10px] text-[var(--muted-fg)] truncate">
                          {m.label}
                        </p>
                        <p className="mt-0.5 text-xs font-bold text-[var(--fg)]">
                          {m.value}
                        </p>
                        <p
                          className={cn(
                            "text-[10px] font-medium",
                            m.positive
                              ? "text-emerald-600 dark:text-emerald-400"
                              : "text-amber-600 dark:text-amber-400"
                          )}
                        >
                          {m.delta}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {msg.suggestion && (
                  <p className="mt-2.5 border-t border-[var(--border)] pt-2 text-[11px] text-[var(--muted-fg)] italic">
                    {msg.suggestion}
                  </p>
                )}
              </div>
            </div>
          ))}

          {thinking && (
            <div className="flex items-start">
              <div className="flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--muted)] px-4 py-3 text-xs text-[var(--muted-fg)]">
                <Sparkles className="h-3.5 w-3.5 text-emerald-500 animate-spin" />
                Analyzing workspace telemetry...
              </div>
            </div>
          )}
        </div>

        {/* Prompt chips */}
        <div className="border-t border-[var(--border)] px-5 pt-3 pb-2">
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => sendPrompt(s)}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--muted)] px-2.5 py-1 text-[11px] font-medium text-[var(--fg)] hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors cursor-pointer"
              >
                {s}
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendPrompt(input);
          }}
          className="flex items-center gap-2 p-4 pt-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about revenue, churn, or AI spend..."
            className="flex-1 h-10 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 text-xs text-[var(--fg)] placeholder:text-[var(--muted-fg)] focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
          <button
            type="submit"
            disabled={!input.trim() || thinking}
            aria-label="Send prompt"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-40 transition-colors cursor-pointer"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </aside>
    </div>
  );
}
