"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";
import {
  FolderKanban,
  Sparkles,
  Users,
  Activity,
  Plus,
  MessageSquare,
  BarChart3,
  ArrowUpRight,
  Clock,
  AlertCircle,
  RotateCcw,
} from "lucide-react";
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
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "@/components/theme-provider";
import { fetchCurrentSession, getStoredSession } from "@/services/auth.service";
import { formatNumber } from "@/lib/utils";

export default function DashboardPage() {
  const { theme } = useTheme();
  const [userName, setUserName] = useState<string>("");
  const [data, setData] = useState<AnalyticsSummaryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const summary = await fetchAnalyticsSummary();
      setData(summary);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const local = getStoredSession();
    if (local?.name) setUserName(local.name.split(" ")[0]);
    fetchCurrentSession().then((session) => {
      if (session?.name) setUserName(session.name.split(" ")[0]);
    });
    loadData();
  }, [loadData]);

  const isDark = theme === "dark";
  const gridStroke = isDark
    ? "rgba(148,163,184,0.12)"
    : "rgba(148,163,184,0.25)";
  const tickColor = isDark ? "#94a3b8" : "#64748b";

  const stats = data
    ? [
        {
          label: "Total Projects",
          value: String(data.totalProjects),
          delta: `${data.activeProjects} active`,
          icon: FolderKanban,
        },
        {
          label: "Total AI Requests",
          value: formatNumber(data.totalRequests),
          delta: "+20.1% vs Nov",
          icon: Sparkles,
        },
        {
          label: "Active Users",
          value: formatNumber(data.activeUsers),
          delta: "+14.2% vs Nov",
          icon: Users,
        },
        {
          label: "Avg. Latency",
          value: `${data.avgLatencyMs} ms`,
          delta: `${data.successRate}% success`,
          icon: Activity,
        },
      ]
    : [];

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--fg)]">
            {userName ? `Welcome back, ${userName}` : "Welcome back"}
          </h1>
          <p className="mt-1 text-sm text-[var(--muted-fg)]">
            Here is an overview of your projects, AI usage, and recent activity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link href="/projects">
            <Button variant="secondary" size="sm">
              <Plus className="h-3.5 w-3.5" />
              New Project
            </Button>
          </Link>
          <Link href="/assistant">
            <Button variant="primary" size="sm">
              <MessageSquare className="h-3.5 w-3.5" />
              Open AI Assistant
            </Button>
          </Link>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <Card className="p-5 border-rose-500/30 bg-rose-500/5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-sm text-rose-600 dark:text-rose-400">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
            <Button variant="secondary" size="sm" onClick={loadData}>
              <RotateCcw className="h-3.5 w-3.5" />
              Retry
            </Button>
          </div>
        </Card>
      )}

      {/* KPI Cards */}
      <section
        aria-label="Workspace metrics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="p-5 animate-pulse">
                <div className="h-3.5 w-24 rounded bg-[var(--muted)]" />
                <div className="mt-4 h-7 w-20 rounded bg-[var(--muted)]" />
                <div className="mt-2 h-3 w-16 rounded bg-[var(--muted)]" />
              </Card>
            ))
          : stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.label} className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[var(--muted-fg)]">
                      {stat.label}
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <p className="mt-3 text-2xl font-bold tracking-tight text-[var(--fg)] font-mono">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    {stat.delta}
                  </p>
                </Card>
              );
            })}
      </section>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>AI Request Volume</CardTitle>
              <CardDescription>
                Monthly requests aggregated from `/api/analytics`
              </CardDescription>
            </div>
            <Badge variant="indigo">Last 6 months</Badge>
          </CardHeader>
          <CardContent>
            {loading || !data ? (
              <div className="h-[280px] w-full rounded-xl bg-[var(--muted)]/60 animate-pulse" />
            ) : (
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={data.monthlyUsage}
                    margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="reqGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#059669" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                      </linearGradient>
                    </defs>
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
                    <Area
                      type="monotone"
                      dataKey="requests"
                      stroke="#059669"
                      strokeWidth={2.5}
                      fill="url(#reqGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>Monthly Cost ($)</CardTitle>
              <CardDescription>Estimated inference spend</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            {loading || !data ? (
              <div className="h-[280px] w-full rounded-xl bg-[var(--muted)]/60 animate-pulse" />
            ) : (
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={data.monthlyUsage}
                    margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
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
                      tickFormatter={(v: number) => `$${v}`}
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
                      formatter={(value: number) => [`$${value}`, "Spend"]}
                    />
                    <Bar
                      dataKey="cost"
                      fill="#0d9488"
                      radius={[6, 6, 0, 0]}
                      barSize={26}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Latest events across your workspace
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="divide-y divide-[var(--border)] p-0">
            {loading || !data
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="px-5 py-4 animate-pulse">
                    <div className="h-3.5 w-64 rounded bg-[var(--muted)]" />
                    <div className="mt-2 h-3 w-40 rounded bg-[var(--muted)]" />
                  </div>
                ))
              : data.recentActivities.map((act) => (
                  <div
                    key={act.id}
                    className="flex items-start justify-between gap-4 px-5 py-3.5"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[var(--fg)]">
                        {act.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--muted-fg)]">
                        {act.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-[var(--muted-fg)]">
                      <Clock className="h-3 w-3" />
                      {act.timestamp}
                    </span>
                  </div>
                ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>
                Jump straight into common tasks
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-2.5">
            <Link
              href="/assistant"
              className="flex items-center justify-between rounded-xl border border-[var(--border)] p-3.5 hover:bg-[var(--muted)] transition-colors"
            >
              <span className="flex items-center gap-3 text-sm font-medium text-[var(--fg)]">
                <MessageSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Start a new AI chat
              </span>
              <ArrowUpRight className="h-4 w-4 text-[var(--muted-fg)]" />
            </Link>
            <Link
              href="/projects"
              className="flex items-center justify-between rounded-xl border border-[var(--border)] p-3.5 hover:bg-[var(--muted)] transition-colors"
            >
              <span className="flex items-center gap-3 text-sm font-medium text-[var(--fg)]">
                <FolderKanban className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                Manage projects
              </span>
              <ArrowUpRight className="h-4 w-4 text-[var(--muted-fg)]" />
            </Link>
            <Link
              href="/analytics"
              className="flex items-center justify-between rounded-xl border border-[var(--border)] p-3.5 hover:bg-[var(--muted)] transition-colors"
            >
              <span className="flex items-center gap-3 text-sm font-medium text-[var(--fg)]">
                <BarChart3 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Explore analytics
              </span>
              <ArrowUpRight className="h-4 w-4 text-[var(--muted-fg)]" />
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
