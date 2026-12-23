"use client";

import React from "react";
import {
  Sparkles,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";
import { AI_INSIGHTS, type AIInsight } from "@/data/mock-data";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useShell } from "@/components/layout/app-shell";

const SEVERITY_ICON: Record<AIInsight["severity"], React.ReactNode> = {
  positive: <TrendingUp className="h-4 w-4 text-emerald-500" />,
  info: <Lightbulb className="h-4 w-4 text-emerald-500" />,
  warning: <AlertTriangle className="h-4 w-4 text-amber-500" />,
};

const SEVERITY_BADGE: Record<
  AIInsight["severity"],
  "success" | "indigo" | "warning"
> = {
  positive: "success",
  info: "indigo",
  warning: "warning",
};

export function InsightsFeed() {
  const { openCopilot } = useShell();

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-emerald-500" />
            <CardTitle>AI Insights</CardTitle>
          </div>
          <CardDescription>
            Automated anomaly detection &amp; recommendations
          </CardDescription>
        </div>
        <Badge variant="indigo">Live</Badge>
      </CardHeader>

      <CardContent className="space-y-3 pt-1">
        {AI_INSIGHTS.map((insight) => (
          <div
            key={insight.id}
            className="group rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 p-3.5 hover:border-emerald-500/35 transition-all"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--card)] border border-[var(--border)]">
                {SEVERITY_ICON[insight.severity]}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[var(--fg)]">
                    {insight.title}
                  </p>
                  <span className="shrink-0 text-[10px] text-[var(--muted-fg)]">
                    {insight.timestamp}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--muted-fg)]">
                  {insight.description}
                </p>
                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <Badge variant={SEVERITY_BADGE[insight.severity]}>
                    {insight.impact}
                  </Badge>
                  <button
                    onClick={() => openCopilot(insight.prompt)}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                  >
                    {insight.actionLabel}
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
