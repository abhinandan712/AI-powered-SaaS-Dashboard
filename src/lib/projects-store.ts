/**
 * Server-Side Projects & Analytics Store
 * --------------------------------------
 * Scopes projects to authenticated workspaces via `workspaceId` (user ID).
 * Seeded with realistic initial records on first access per workspace so
 * newly registered users see a rich dashboard immediately.
 *
 * Production Persistence Note:
 * In serverless environments (Vercel Functions), in-memory state resets on
 * cold starts. Attach a PostgreSQL/Supabase/KV adapter behind this interface
 * using `process.env.DATABASE_URL` for durable multi-instance storage.
 */

import { randomUUID } from "crypto";
import type { ActivityRecord, Project, ProjectPriority, ProjectStatus } from "@/types";

export interface StoredProject extends Project {
  workspaceId: string;
}

const SEED_TEMPLATES: Array<Omit<Project, "id">> = [
  {
    name: "Enterprise Lead Scorer",
    description:
      "Scores inbound SaaS leads using firmographic signals and product intent.",
    status: "Active",
    priority: "High",
    model: "Gemini 2.5 Flash",
    requests: 48210,
    updatedAt: "2026-12-22",
    owner: "Product Team",
  },
  {
    name: "Support Ticket Triage",
    description:
      "Categorizes customer tickets, detects urgency, and drafts suggested responses.",
    status: "Active",
    priority: "High",
    model: "Gemini 2.5 Pro",
    requests: 31420,
    updatedAt: "2026-12-21",
    owner: "Support Ops",
  },
  {
    name: "Onboarding Copilot",
    description:
      "Guides new workspace admins through integrations and initial setup steps.",
    status: "In Review",
    priority: "Medium",
    model: "Gemini 2.5 Flash",
    requests: 9840,
    updatedAt: "2026-12-20",
    owner: "Growth Team",
  },
  {
    name: "Weekly Executive Digest",
    description:
      "Summarizes MRR, churn risk, and feature adoption into a Monday morning brief.",
    status: "Active",
    priority: "Medium",
    model: "Gemini 2.0 Flash",
    requests: 14560,
    updatedAt: "2026-12-19",
    owner: "Analytics Team",
  },
  {
    name: "Contract Clause Reviewer",
    description:
      "Highlights non-standard procurement clauses and flags potential risks.",
    status: "Draft",
    priority: "Low",
    model: "Gemini 2.5 Pro",
    requests: 1280,
    updatedAt: "2026-12-18",
    owner: "Legal Ops",
  },
  {
    name: "Knowledge Base Search",
    description:
      "Semantic vector search across product docs, changelogs, and FAQs.",
    status: "Active",
    priority: "High",
    model: "Gemini 2.5 Flash",
    requests: 26390,
    updatedAt: "2026-12-17",
    owner: "Docs Team",
  },
  {
    name: "Release Notes Generator",
    description:
      "Turns merged pull requests into customer-friendly changelog entries.",
    status: "Draft",
    priority: "Low",
    model: "Gemini 2.0 Flash",
    requests: 640,
    updatedAt: "2026-12-15",
    owner: "Engineering",
  },
  {
    name: "Legacy Feedback Classifier",
    description: "Initial prototype replaced by Support Ticket Triage v2.",
    status: "Archived",
    priority: "Low",
    model: "Gemini 2.0 Flash",
    requests: 10200,
    updatedAt: "2026-11-28",
    owner: "Support Ops",
  },
];

export const RECENT_ACTIVITIES: ActivityRecord[] = [
  {
    id: "act-1",
    title: "Enterprise Lead Scorer processed 1,240 leads",
    subtitle: "Average response latency: 218 ms",
    category: "ai",
    timestamp: "6 mins ago",
  },
  {
    id: "act-2",
    title: "Onboarding Copilot moved to In Review",
    subtitle: "Ready for QA sign-off",
    category: "project",
    timestamp: "42 mins ago",
  },
  {
    id: "act-3",
    title: "Gemini streaming enabled for AI Assistant",
    subtitle: "Real-time token delivery via /api/chat",
    category: "system",
    timestamp: "2 hours ago",
  },
  {
    id: "act-4",
    title: "Semantic cache hit rate reached 41.6%",
    subtitle: "Estimated monthly savings: $1,180",
    category: "system",
    timestamp: "5 hours ago",
  },
  {
    id: "act-5",
    title: "Weekly Executive Digest delivered",
    subtitle: "Sent to 8 workspace subscribers",
    category: "ai",
    timestamp: "1 day ago",
  },
];

const globalForProjects = globalThis as unknown as {
  __pulseaiProjects?: Map<string, StoredProject[]>;
};

function getWorkspacesMap(): Map<string, StoredProject[]> {
  if (!globalForProjects.__pulseaiProjects) {
    globalForProjects.__pulseaiProjects = new Map<string, StoredProject[]>();
  }
  return globalForProjects.__pulseaiProjects;
}

function getWorkspaceProjects(workspaceId: string): StoredProject[] {
  const map = getWorkspacesMap();
  if (!map.has(workspaceId)) {
    const seeded: StoredProject[] = SEED_TEMPLATES.map((tpl, idx) => ({
      ...tpl,
      id: `prj-${idx + 1}`,
      workspaceId,
    }));
    map.set(workspaceId, seeded);
  }
  return map.get(workspaceId)!;
}

function stripWorkspace(p: StoredProject): Project {
  const { workspaceId: _ignored, ...rest } = p;
  void _ignored;
  return rest;
}

export interface ProjectQuery {
  search?: string;
  status?: string;
  sortBy?: "updatedAt" | "name" | "requests";
  sortOrder?: "asc" | "desc";
  page?: number;
  pageSize?: number;
}

export function listProjects(workspaceId: string, query: ProjectQuery = {}) {
  const all = getWorkspaceProjects(workspaceId);
  const q = (query.search || "").trim().toLowerCase();
  const status = query.status || "All";
  const sortBy = query.sortBy || "updatedAt";
  const sortOrder = query.sortOrder || (sortBy === "name" ? "asc" : "desc");
  const pageSize = Math.min(Math.max(Number(query.pageSize) || 6, 1), 50);

  const filtered = all.filter((p) => {
    const matchStatus = status === "All" || p.status === status;
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.owner.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const sorted = [...filtered].sort((a, b) => {
    let cmp = 0;
    if (sortBy === "name") cmp = a.name.localeCompare(b.name);
    else if (sortBy === "requests") cmp = a.requests - b.requests;
    else cmp = a.updatedAt.localeCompare(b.updatedAt);
    return sortOrder === "asc" ? cmp : -cmp;
  });

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(Math.max(Number(query.page) || 1, 1), totalPages);
  const items = sorted
    .slice((page - 1) * pageSize, page * pageSize)
    .map(stripWorkspace);

  return {
    items,
    total,
    page,
    pageSize,
    totalPages,
  };
}

export function createProject(
  workspaceId: string,
  input: {
    name: string;
    description: string;
    status: ProjectStatus;
    priority: ProjectPriority;
    model: string;
    owner: string;
  }
): Project {
  const list = getWorkspaceProjects(workspaceId);
  const created: StoredProject = {
    id: `prj-${randomUUID().slice(0, 8)}`,
    workspaceId,
    name: input.name.trim(),
    description: input.description.trim(),
    status: input.status,
    priority: input.priority,
    model: input.model,
    owner: input.owner.trim(),
    requests: 0,
    updatedAt: new Date().toISOString().slice(0, 10),
  };
  list.unshift(created);
  return stripWorkspace(created);
}

export function updateProject(
  workspaceId: string,
  id: string,
  updates: Partial<{
    name: string;
    description: string;
    status: ProjectStatus;
    priority: ProjectPriority;
    model: string;
    owner: string;
  }>
): Project | null {
  const list = getWorkspaceProjects(workspaceId);
  const idx = list.findIndex((p) => p.id === id);
  if (idx === -1) return null;

  const existing = list[idx];
  const updated: StoredProject = {
    ...existing,
    ...updates,
    name: updates.name !== undefined ? updates.name.trim() : existing.name,
    description:
      updates.description !== undefined
        ? updates.description.trim()
        : existing.description,
    owner: updates.owner !== undefined ? updates.owner.trim() : existing.owner,
    updatedAt: new Date().toISOString().slice(0, 10),
  };
  list[idx] = updated;
  return stripWorkspace(updated);
}

export function deleteProject(workspaceId: string, id: string): boolean {
  const list = getWorkspaceProjects(workspaceId);
  const idx = list.findIndex((p) => p.id === id);
  if (idx === -1) return false;
  list.splice(idx, 1);
  return true;
}

const MODEL_COLORS: Record<string, string> = {
  "Gemini 2.5 Flash": "#059669",
  "Gemini 2.5 Pro": "#0d9488",
  "Gemini 2.0 Flash": "#34d399",
};

export function getAnalyticsSummary(workspaceId: string) {
  const projects = getWorkspaceProjects(workspaceId);
  const totalRequests = projects.reduce((sum, p) => sum + p.requests, 0);
  const activeProjects = projects.filter((p) => p.status === "Active").length;

  // Aggregate real per-model distribution from workspace projects
  const byModel = new Map<string, number>();
  for (const p of projects) {
    byModel.set(p.model, (byModel.get(p.model) ?? 0) + p.requests);
  }

  const modelBreakdown = Array.from(byModel.entries())
    .map(([model, requests]) => ({
      model,
      requests,
      success: model.includes("Pro") ? 99.6 : model.includes("2.5") ? 99.7 : 99.3,
      avgMs: model.includes("Pro") ? 428 : model.includes("2.5") ? 214 : 186,
      color: MODEL_COLORS[model] || "#0d9488",
    }))
    .sort((a, b) => b.requests - a.requests);

  const scale = totalRequests > 0 ? totalRequests / 142540 : 0.25;
  const monthlyUsage = [
    { month: "Jul", requests: Math.round(48200 * scale), latency: 410, cost: Math.round(340 * scale) },
    { month: "Aug", requests: Math.round(61400 * scale), latency: 382, cost: Math.round(420 * scale) },
    { month: "Sep", requests: Math.round(78900 * scale), latency: 348, cost: Math.round(510 * scale) },
    { month: "Oct", requests: Math.round(94200 * scale), latency: 315, cost: Math.round(590 * scale) },
    { month: "Nov", requests: Math.round(118600 * scale), latency: 294, cost: Math.round(685 * scale) },
    { month: "Dec", requests: totalRequests, latency: 268, cost: Math.round(790 * scale) },
  ];

  const sixMonthTotal = monthlyUsage.reduce((sum, m) => sum + m.requests, 0);

  return {
    totalProjects: projects.length,
    activeProjects,
    totalRequests,
    sixMonthTotal,
    activeUsers: 2841,
    avgLatencyMs: 268,
    successRate: 99.5,
    estimatedMonthlyCost: Math.round(790 * scale),
    monthlyUsage,
    modelBreakdown,
    recentActivities: RECENT_ACTIVITIES,
  };
}

export function resetProjectsStoreForTests() {
  getWorkspacesMap().clear();
}
