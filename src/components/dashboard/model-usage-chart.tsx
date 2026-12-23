"use client";

import React, { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import { MODEL_USAGE_DATA } from "@/data/mock-data";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { cn, formatCurrency } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";

type MetricMode = "tokens" | "cost";

export function ModelUsageChart() {
  const [mode, setMode] = useState<MetricMode>("tokens");
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center">
        <div>
          <CardTitle>Model Usage</CardTitle>
          <CardDescription>
            {mode === "tokens"
              ? "Millions of tokens processed"
              : "Monthly inference spend (USD)"}
          </CardDescription>
        </div>

        <div className="flex items-center rounded-xl border border-[var(--border)] bg-[var(--muted)] p-0.5">
          {(["tokens", "cost"] as MetricMode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={cn(
                "rounded-lg px-2.5 py-1 text-xs font-medium capitalize transition-all cursor-pointer",
                mode === m
                  ? "bg-[var(--card)] text-[var(--fg)] shadow-xs"
                  : "text-[var(--muted-fg)] hover:text-[var(--fg)]"
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </CardHeader>

      <CardContent className="pt-1">
        <div className="h-[225px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={MODEL_USAGE_DATA}
              layout="vertical"
              margin={{ top: 4, right: 16, left: 10, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={
                  isDark ? "rgba(148,163,184,0.12)" : "rgba(148,163,184,0.22)"
                }
                horizontal={false}
              />
              <XAxis
                type="number"
                tick={{ fill: isDark ? "#94a3b8" : "#64748b", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) =>
                  mode === "tokens" ? `${v}M` : `$${v}`
                }
              />
              <YAxis
                type="category"
                dataKey="model"
                width={84}
                tick={{ fill: isDark ? "#cbd5e1" : "#334155", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{
                  fill: isDark
                    ? "rgba(99,102,241,0.08)"
                    : "rgba(99,102,241,0.06)",
                }}
                contentStyle={{
                  backgroundColor: isDark ? "#0e1424" : "#ffffff",
                  border: `1px solid ${isDark ? "#1e293b" : "#e2e8f0"}`,
                  borderRadius: "12px",
                  fontSize: "12px",
                }}
                formatter={(value: number) => [
                  mode === "tokens" ? `${value}M tokens` : formatCurrency(value),
                  mode === "tokens" ? "Volume" : "Spend",
                ]}
              />
              <Bar dataKey={mode} radius={[0, 8, 8, 0]} barSize={20}>
                {MODEL_USAGE_DATA.map((entry) => (
                  <Cell key={entry.model} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs">
          <span className="text-[var(--muted-fg)]">Smart Routing Savings</span>
          <span className="font-semibold text-emerald-600 dark:text-emerald-400">
            $1,180 / mo saved
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
