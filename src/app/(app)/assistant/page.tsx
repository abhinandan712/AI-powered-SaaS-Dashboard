"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Send,
  Sparkles,
  History,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import type { ChatMessage, ChatSession } from "@/types";
import { AVAILABLE_MODELS, SUGGESTED_PROMPTS } from "@/constants/navigation";
import { generateAICompletion } from "@/services/ai.service";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { ChatSidebar } from "@/components/assistant/chat-sidebar";
import { MessageBubble } from "@/components/assistant/message-bubble";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";

function nowLabel() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

const DEFAULT_SESSIONS: ChatSession[] = [
  {
    id: "chat-default",
    title: "Welcome to PulseAI",
    updatedAt: "Just now",
    messages: [
      {
        id: "m-welcome",
        role: "assistant",
        createdAt: "Now",
        content:
          "Hi! I'm your PulseAI Assistant, powered by the Google Gemini API. Ask me to summarize projects, draft stakeholder updates, or optimize AI latency.",
      },
    ],
  },
];

export default function AssistantPage() {
  const [sessions, setSessions] = useLocalStorage<ChatSession[]>(
    "pulseai-chat-sessions",
    DEFAULT_SESSIONS
  );
  const [activeId, setActiveId] = useState<string>(DEFAULT_SESSIONS[0].id);
  const [input, setInput] = useState("");
  const [model, setModel] = useState(AVAILABLE_MODELS[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const activeSession =
    sessions.find((s) => s.id === activeId) || sessions[0] || DEFAULT_SESSIONS[0];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeSession?.messages.length, isLoading]);

  const handleNewChat = () => {
    const newSession: ChatSession = {
      id: `chat-${Date.now()}`,
      title: "New conversation",
      updatedAt: "Just now",
      messages: [
        {
          id: `m-${Date.now()}`,
          role: "assistant",
          createdAt: nowLabel(),
          content: "Started a fresh conversation. What would you like to work on?",
        },
      ],
    };
    setSessions((prev) => [newSession, ...prev]);
    setActiveId(newSession.id);
    setLastFailedPrompt(null);
  };

  const handleDeleteChat = (id: string) => {
    setSessions((prev) => {
      const next = prev.filter((s) => s.id !== id);
      if (id === activeId && next.length > 0) {
        setActiveId(next[0].id);
      }
      return next.length > 0 ? next : DEFAULT_SESSIONS;
    });
    toast.success("Chat deleted");
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
      createdAt: nowLabel(),
    };

    const currentId = activeSession.id;
    setSessions((prev) =>
      prev.map((s) => {
        if (s.id !== currentId) return s;
        const shouldRename =
          s.title === "New conversation" || s.title === "Welcome to PulseAI";
        return {
          ...s,
          title: shouldRename ? trimmed.slice(0, 36) : s.title,
          updatedAt: "Just now",
          messages: [...s.messages, userMsg],
        };
      })
    );

    setInput("");
    setIsLoading(true);
    setLastFailedPrompt(null);

    try {
      const history = activeSession.messages
        .filter((m) => !m.error)
        .slice(-10)
        .map((m) => ({ role: m.role, content: m.content }));
      const res = await generateAICompletion({ prompt: trimmed, model, history });
      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: res.content,
        createdAt: `${nowLabel()} · ${res.model} · ${res.latencyMs}ms`,
      };
      setSessions((prev) =>
        prev.map((s) =>
          s.id === currentId
            ? { ...s, messages: [...s.messages, aiMsg] }
            : s
        )
      );
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to generate response.";
      setLastFailedPrompt(trimmed);
      const errMsg: ChatMessage = {
        id: `e-${Date.now()}`,
        role: "assistant",
        content: message,
        createdAt: nowLabel(),
        error: true,
      };
      setSessions((prev) =>
        prev.map((s) =>
          s.id === currentId
            ? { ...s, messages: [...s.messages, errMsg] }
            : s
        )
      );
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-7.5rem)] min-h-[560px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)] shadow-sm">
      <div className="flex flex-1 overflow-hidden">
        <ChatSidebar
          sessions={sessions}
          activeId={activeSession.id}
          onSelect={setActiveId}
          onNewChat={handleNewChat}
          onDelete={handleDeleteChat}
          mobileOpen={sidebarOpen}
          onCloseMobile={() => setSidebarOpen(false)}
        />

        {/* Main Chat Area */}
        <div className="flex flex-1 flex-col min-w-0">
          {/* Chat Header */}
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--card)] px-4 py-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open chat history"
                className="lg:hidden rounded-lg border border-[var(--border)] p-1.5 text-[var(--muted-fg)] hover:text-[var(--fg)]"
              >
                <History className="h-4 w-4" />
              </button>
              <Sparkles className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <div className="min-w-0">
                <h1 className="truncate text-sm font-semibold text-[var(--fg)]">
                  {activeSession.title}
                </h1>
                <p className="text-[11px] text-[var(--muted-fg)]">
                  Powered by Gemini API · Server-side via /api/chat
                </p>
              </div>
            </div>

            <div className="w-40 sm:w-48 shrink-0">
              <Select
                aria-label="Select AI model"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="h-8 text-xs"
              >
                {AVAILABLE_MODELS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 space-y-5">
            {activeSession.messages.map((msg) => (
              <MessageBubble
                key={msg.id}
                message={msg}
                onRetry={
                  msg.error && lastFailedPrompt
                    ? () => sendMessage(lastFailedPrompt)
                    : undefined
                }
              />
            ))}

            {isLoading && (
              <div className="flex items-center gap-2.5 text-xs text-[var(--muted-fg)]">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--muted)]">
                  <Loader2 className="h-4 w-4 animate-spin text-emerald-600 dark:text-emerald-400" />
                </div>
                <span className="animate-ai-pulse">
                  AI assistant is typing...
                </span>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Suggested Prompts */}
          <div className="border-t border-[var(--border)] bg-[var(--card)]/70 px-4 pt-3 pb-2">
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={isLoading}
                  onClick={() => sendMessage(prompt)}
                  className="rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1 text-[11px] font-medium text-[var(--fg)] hover:border-emerald-500/40 hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-end gap-2 bg-[var(--card)] px-4 pb-4 pt-1"
          >
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage(input);
                }
              }}
              placeholder="Ask PulseAI anything... (Press Enter to send)"
              aria-label="Chat message input"
              className="flex-1 max-h-32 min-h-[42px] resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--muted-fg)] focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
            <Button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="h-[42px] px-4 shrink-0"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Send</span>
            </Button>
          </form>

          {lastFailedPrompt && (
            <div className="flex items-center gap-2 border-t border-rose-500/20 bg-rose-500/5 px-4 py-2 text-[11px] text-rose-600 dark:text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              Last request failed. Click Retry above the error bubble to send
              again.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
