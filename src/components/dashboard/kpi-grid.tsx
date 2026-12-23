"use client";

import React from "react";
import {
  DollarSign,
  Users,
  Sparkles,
  Zap,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { KPI_METRICS, type KpiMetric } from "@/data/mock-data";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

function Sparkline({
  data,
  color,
}: {
  data: number[];
  color: string;
}) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 92;
  const height = 32;

  const points = data
    .map((val, idx) => {
      const x = (idx / (data.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 6) - 3;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible shrink-0"
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

const ICON_MAP: Record<KpiMetric["icon"], React.ReactNode> = {
  revenue: <DollarSign className="h-4 w-4 text-emerald-500" />,
  users: <Users className="h-4 w-4 text-cyan-500" />,
  ai: <Sparkles className="h-4 w-4 text-violet-500" />,
  latency: <Zap className="h-4 w-4 text-emerald-500" />,
};

const SPARK_COLOR: Record<KpiMetric["icon"], string> = {
  revenue: "#059669",
  users: "#06b6d4",
  ai: "#8b5cf6",
  latency: "#10b981",
};

export function KpiGrid() {
  return (
    <section
      aria-label="Key performance indicators"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {KPI_METRICS.map((metric) => (
        <Card
          key={metric.id}
          className="group relative overflow-hidden p-5 hover:border-emerald-500/35 hover:shadow-md transition-all duration-200"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--muted)] border border-[var(--border)]">
              {ICON_MAP[metric.icon]}
            </div>
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold",
                metric.isPositive
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
              )}
            >
              {metric.trend === "up" ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              {metric.delta}
            </span>
          </div>

          <div className="mt-4 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[var(--muted-fg)] truncate">
                {metric.label}
              </p>
              <p className="mt-1 text-2xl font-bold tracking-tight text-[var(--fg)]">
                {metric.value}
              </p>
              <p className="mt-1 text-[11px] text-[var(--muted-fg)]">
                {metric.sublabel}
              </p>
            </div>
            <Sparkline
              data={metric.sparkline}
              color={SPARK_COLOR[metric.icon]}
            />
          </div>
        </Card>
      ))}
    </section>
  );
}
