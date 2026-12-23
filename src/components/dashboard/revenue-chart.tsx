"use client";

import React, { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { Sparkles } from "lucide-react";
import { REVENUE_DATA, type Timeframe } from "@/data/mock-data";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { cn, formatCurrency } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";

const TIMEFRAMES: Timeframe[] = ["7d", "30d", "90d", "12m"];

export function RevenueChart() {
  const [timeframe, setTimeframe] = useState<Timeframe>("30d");
  const { theme } = useTheme();
  const data = REVENUE_DATA[timeframe];

  const isDark = theme === "dark";
  const gridStroke = isDark ? "rgba(148,163,184,0.12)" : "rgba(148,163,184,0.22)";
  const tickColor = isDark ? "#94a3b8" : "#64748b";

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex-wrap items-center">
        <div>
          <div className="flex items-center gap-2">
            <CardTitle>Revenue &amp; AI Forecast</CardTitle>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
              <Sparkles className="h-2.5 w-2.5" />
              91% confidence
            </span>
          </div>
          <CardDescription>
            Live MRR trajectory vs. predictive AI revenue model
          </CardDescription>
        </div>

        <div className="flex items-center rounded-xl border border-[var(--border)] bg-[var(--muted)] p-0.5">
          {TIMEFRAMES.map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={cn(
                "rounded-lg px-2.5 py-1 text-xs font-medium transition-all cursor-pointer",
                timeframe === tf
                  ? "bg-[var(--card)] text-[var(--fg)] shadow-xs"
                  : "text-[var(--muted-fg)] hover:text-[var(--fg)]"
              )}
            >
              {tf}
            </button>
          ))}
        </div>
      </CardHeader>

      <CardContent className="pt-1">
        <div className="mb-3 flex flex-wrap items-center gap-4 text-[11px] text-[var(--muted-fg)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            Actual MRR
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-500" />
            AI Forecast
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />
            AI-Attributed Revenue
          </span>
        </div>

        <div className="h-[290px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
            >
              <defs>
                <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.32} />
                  <stop offset="95%" stopColor="#059669" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="aiGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={gridStroke}
                vertical={false}
              />
              <XAxis
                dataKey="date"
                tick={{ fill: tickColor, fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v: number) => `$${Math.round(v / 1000)}k`}
                tick={{ fill: tickColor, fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? "#0e1424" : "#ffffff",
                  border: `1px solid ${isDark ? "#1e293b" : "#e2e8f0"}`,
                  borderRadius: "12px",
                  fontSize: "12px",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                }}
                labelStyle={{
                  color: isDark ? "#f1f5f9" : "#0f172a",
                  fontWeight: 600,
                  marginBottom: "4px",
                }}
                formatter={(value: number, name: string) => [
                  formatCurrency(value),
                  name === "mrr"
                    ? "Actual MRR"
                    : name === "forecast"
                    ? "AI Forecast"
                    : "AI Revenue",
                ]}
              />
              <Area
                type="monotone"
                dataKey="forecast"
                stroke="#06b6d4"
                strokeWidth={2}
                strokeDasharray="5 4"
                fill="none"
              />
              <Area
                type="monotone"
                dataKey="mrr"
                stroke="#059669"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#mrrGrad)"
              />
              <Area
                type="monotone"
                dataKey="aiRevenue"
                stroke="#8b5cf6"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#aiGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
