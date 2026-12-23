"use client";

import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import {
  AI_MODEL_BREAKDOWN,
  MONTHLY_USAGE_DATA,
} from "@/services/projects.service";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "@/components/theme-provider";
import { formatNumber } from "@/lib/utils";

const SUMMARY_METRICS = [
  { label: "Total Requests (6mo)", value: "543,800", delta: "+24.6%" },
  { label: "Avg. Success Rate", value: "99.4%", delta: "+0.3%" },
  { label: "Median Latency", value: "268 ms", delta: "-34.6%" },
  { label: "Est. Monthly Cost", value: "$790", delta: "+15.3%" },
];

export default function AnalyticsPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const gridStroke = isDark
    ? "rgba(148,163,184,0.12)"
    : "rgba(148,163,184,0.25)";
  const tickColor = isDark ? "#94a3b8" : "#64748b";

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--fg)]">
          Analytics
        </h1>
        <p className="mt-1 text-sm text-[var(--muted-fg)]">
          Interactive usage statistics, monthly activity, and AI performance overview.
        </p>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SUMMARY_METRICS.map((m) => (
          <Card key={m.label} className="p-5">
            <p className="text-xs font-medium text-[var(--muted-fg)]">
              {m.label}
            </p>
            <div className="mt-2 flex items-baseline justify-between gap-2">
              <p className="text-2xl font-bold text-[var(--fg)]">{m.value}</p>
              <Badge variant="success">{m.delta}</Badge>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Monthly AI Requests &amp; Latency</CardTitle>
              <CardDescription>
                Request volume (line) over the last 6 months
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[290px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={MONTHLY_USAGE_DATA}
                  margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke={gridStroke}
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: tickColor, fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={(v: number) => `${Math.round(v / 1000)}k`}
                    tick={{ fill: tickColor, fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? "#101614" : "#ffffff",
                      border: `1px solid ${isDark ? "#1e2925" : "#e2e6e3"}`,
                      borderRadius: "10px",
                      fontSize: "12px",
                    }}
                    formatter={(value: number) => [
                      formatNumber(value),
                      "Requests",
                    ]}
                  />
                  <Line
                    type="monotone"
                    dataKey="requests"
                    stroke="#059669"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: "#059669" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>Average Response Latency (ms)</CardTitle>
              <CardDescription>
                Lower is better — steady improvement via routing
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[290px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={MONTHLY_USAGE_DATA}
                  margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke={gridStroke}
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: tickColor, fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={(v: number) => `${v}ms`}
                    tick={{ fill: tickColor, fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? "#101614" : "#ffffff",
                      border: `1px solid ${isDark ? "#1e2925" : "#e2e6e3"}`,
                      borderRadius: "10px",
                      fontSize: "12px",
                    }}
                    formatter={(value: number) => [`${value} ms`, "Latency"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="latency"
                    stroke="#0d9488"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: "#0d9488" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Model Breakdown Bar Chart */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>AI Request Analytics by Model</CardTitle>
            <CardDescription>
              Distribution of requests, success rates, and average latency (mock telemetry)
            </CardDescription>
          </div>
          <Badge variant="indigo">4 Models</Badge>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-6 lg:grid-cols-2 items-center">
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={AI_MODEL_BREAKDOWN}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={gridStroke}
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  tickFormatter={(v: number) => `${Math.round(v / 1000)}k`}
                  tick={{ fill: tickColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="model"
                  width={118}
                  tick={{ fill: tickColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? "#101614" : "#ffffff",
                    border: `1px solid ${isDark ? "#1e2925" : "#e2e6e3"}`,
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                  formatter={(value: number) => [
                    formatNumber(value),
                    "Requests",
                  ]}
                />
                <Bar dataKey="requests" radius={[0, 6, 6, 0]} barSize={22}>
                  {AI_MODEL_BREAKDOWN.map((entry) => (
                    <Cell key={entry.model} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border)] text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-fg)]">
                  <th className="py-2.5">Model</th>
                  <th className="py-2.5 text-right">Requests</th>
                  <th className="py-2.5 text-right">Success</th>
                  <th className="py-2.5 text-right">Avg ms</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {AI_MODEL_BREAKDOWN.map((row) => (
                  <tr key={row.model}>
                    <td className="py-3 font-medium text-[var(--fg)] flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: row.color }}
                      />
                      {row.model}
                    </td>
                    <td className="py-3 text-right tabular-nums text-[var(--fg)]">
                      {formatNumber(row.requests)}
                    </td>
                    <td className="py-3 text-right tabular-nums text-emerald-600 dark:text-emerald-400">
                      {row.success}%
                    </td>
                    <td className="py-3 text-right tabular-nums text-[var(--muted-fg)]">
                      {row.avgMs} ms
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
