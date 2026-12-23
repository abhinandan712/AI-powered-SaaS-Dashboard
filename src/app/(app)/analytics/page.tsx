"use client";

import React, { useCallback, useEffect, useState } from "react";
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
import { AlertCircle, RotateCcw } from "lucide-react";
import {
  fetchAnalyticsSummary,
  type AnalyticsSummaryResponse,
} from "@/services/projects.service";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { formatNumber } from "@/lib/utils";

export default function AnalyticsPage() {
  const { theme } = useTheme();
  const [data, setData] = useState<AnalyticsSummaryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAnalytics = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const summary = await fetchAnalyticsSummary();
      setData(summary);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load analytics."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  const isDark = theme === "dark";
  const gridStroke = isDark
    ? "rgba(148,163,184,0.12)"
    : "rgba(148,163,184,0.25)";
  const tickColor = isDark ? "#94a3b8" : "#64748b";

  const summaryMetrics = data
    ? [
        {
          label: "Total Requests (6mo)",
          value: formatNumber(data.sixMonthTotal),
          delta: "+24.6%",
        },
        {
          label: "Avg. Success Rate",
          value: `${data.successRate}%`,
          delta: "+0.3%",
        },
        {
          label: "Median Latency",
          value: `${data.avgLatencyMs} ms`,
          delta: "-34.6%",
        },
        {
          label: "Est. Monthly Cost",
          value: `$${data.estimatedMonthlyCost}`,
          delta: `${data.totalProjects} projects`,
        },
      ]
    : [];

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

      {error && (
        <Card className="p-5 border-rose-500/30 bg-rose-500/5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-sm text-rose-600 dark:text-rose-400">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
            <Button variant="secondary" size="sm" onClick={loadAnalytics}>
              <RotateCcw className="h-3.5 w-3.5" />
              Retry
            </Button>
          </div>
        </Card>
      )}

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="p-5 animate-pulse">
                <div className="h-3.5 w-28 rounded bg-[var(--muted)]" />
                <div className="mt-3 h-7 w-20 rounded bg-[var(--muted)]" />
              </Card>
            ))
          : summaryMetrics.map((m) => (
              <Card key={m.label} className="p-5">
                <p className="text-xs font-medium text-[var(--muted-fg)]">
                  {m.label}
                </p>
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <p className="text-2xl font-bold text-[var(--fg)] font-mono">
                    {m.value}
                  </p>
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
            {loading || !data ? (
              <div className="h-[290px] w-full rounded-xl bg-[var(--muted)]/60 animate-pulse" />
            ) : (
              <div className="h-[290px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={data.monthlyUsage}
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
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>Average Response Latency (ms)</CardTitle>
              <CardDescription>
                Lower is better — steady improvement via model routing
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            {loading || !data ? (
              <div className="h-[290px] w-full rounded-xl bg-[var(--muted)]/60 animate-pulse" />
            ) : (
              <div className="h-[290px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={data.monthlyUsage}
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
            )}
          </CardContent>
        </Card>
      </div>

      {/* Model Breakdown Bar Chart */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>AI Request Analytics by Model</CardTitle>
            <CardDescription>
              Aggregated from active Gemini models in your workspace
            </CardDescription>
          </div>
          {data && (
            <Badge variant="indigo">
              {data.modelBreakdown.length} Models
            </Badge>
          )}
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-6 lg:grid-cols-2 items-center">
          {loading || !data ? (
            <div className="h-[260px] w-full rounded-xl bg-[var(--muted)]/60 animate-pulse lg:col-span-2" />
          ) : (
            <>
              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={data.modelBreakdown}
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
                      {data.modelBreakdown.map((entry) => (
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
                    {data.modelBreakdown.map((row) => (
                      <tr key={row.model}>
                        <td className="py-3 font-medium text-[var(--fg)] flex items-center gap-2">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: row.color }}
                          />
                          {row.model}
                        </td>
                        <td className="py-3 text-right tabular-nums text-[var(--fg)] font-mono">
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
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
