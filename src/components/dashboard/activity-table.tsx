"use client";

import React, { useMemo, useState } from "react";
import { Search, Filter } from "lucide-react";
import { AUTOMATION_EVENTS, type AutomationEvent } from "@/data/mock-data";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const STATUS_VARIANT: Record<
  AutomationEvent["status"],
  "success" | "indigo" | "warning" | "default"
> = {
  Completed: "success",
  Running: "indigo",
  Warning: "warning",
  Queued: "default",
};

const FILTERS = ["All", "Completed", "Running", "Warning", "Queued"] as const;

export function ActivityTable() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<(typeof FILTERS)[number]>("All");

  const filtered = useMemo(() => {
    return AUTOMATION_EVENTS.filter((evt) => {
      const matchesStatus =
        statusFilter === "All" || evt.status === statusFilter;
      const q = search.toLowerCase().trim();
      const matchesSearch =
        !q ||
        evt.workflow.toLowerCase().includes(q) ||
        evt.customer.toLowerCase().includes(q) ||
        evt.model.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [search, statusFilter]);

  return (
    <Card>
      <CardHeader className="flex-col sm:flex-row sm:items-center gap-3">
        <div>
          <CardTitle>Recent AI Automation Runs</CardTitle>
          <CardDescription>
            Real-time execution log across connected customer workspaces
          </CardDescription>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted-fg)]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter runs..."
              className="h-8 w-44 rounded-lg border border-[var(--border)] bg-[var(--bg)] pl-8 pr-2.5 text-xs text-[var(--fg)] placeholder:text-[var(--muted-fg)] focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="relative flex items-center">
            <Filter className="pointer-events-none absolute left-2.5 h-3 w-3 text-[var(--muted-fg)]" />
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as (typeof FILTERS)[number])
              }
              aria-label="Filter by status"
              className="h-8 rounded-lg border border-[var(--border)] bg-[var(--bg)] pl-7 pr-3 text-xs text-[var(--fg)] focus:border-emerald-500 focus:outline-none cursor-pointer"
            >
              {FILTERS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-y border-[var(--border)] bg-[var(--muted)]/50 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-fg)]">
                <th className="px-5 py-3">Workflow</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Model</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Latency</th>
                <th className="px-4 py-3 text-right">Tokens</th>
                <th className="px-4 py-3 text-right">Cost</th>
                <th className="px-5 py-3 text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-10 text-center text-xs text-[var(--muted-fg)]"
                  >
                    No automation runs match your filter.
                  </td>
                </tr>
              ) : (
                filtered.map((evt) => (
                  <tr
                    key={evt.id}
                    className="hover:bg-[var(--muted)]/40 transition-colors"
                  >
                    <td className="px-5 py-3.5 font-semibold text-[var(--fg)] whitespace-nowrap">
                      {evt.workflow}
                    </td>
                    <td className="px-4 py-3.5 text-[var(--muted-fg)] whitespace-nowrap">
                      {evt.customer}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className="rounded-md bg-[var(--muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--fg)]">
                        {evt.model}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <Badge variant={STATUS_VARIANT[evt.status]}>
                        {evt.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5 text-right tabular-nums text-[var(--muted-fg)] whitespace-nowrap">
                      {evt.latency}
                    </td>
                    <td className="px-4 py-3.5 text-right tabular-nums text-[var(--muted-fg)] whitespace-nowrap">
                      {evt.tokens}
                    </td>
                    <td className="px-4 py-3.5 text-right tabular-nums font-medium text-[var(--fg)] whitespace-nowrap">
                      {evt.cost}
                    </td>
                    <td className="px-5 py-3.5 text-right text-[var(--muted-fg)] whitespace-nowrap">
                      {evt.time}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
