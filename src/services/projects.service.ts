/**
 * Projects & Analytics REST API Client
 * ------------------------------------
 * Calls authenticated backend Route Handlers (`/api/projects`, `/api/analytics`).
 */

import type { ActivityRecord, Project } from "@/types";
import type { ProjectFormValues } from "@/lib/validations";

export interface ProjectsListResponse {
  items: Project[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface AnalyticsSummaryResponse {
  totalProjects: number;
  activeProjects: number;
  totalRequests: number;
  sixMonthTotal: number;
  activeUsers: number;
  avgLatencyMs: number;
  successRate: number;
  estimatedMonthlyCost: number;
  monthlyUsage: Array<{
    month: string;
    requests: number;
    latency: number;
    cost: number;
  }>;
  modelBreakdown: Array<{
    model: string;
    requests: number;
    success: number;
    avgMs: number;
    color: string;
  }>;
  recentActivities: ActivityRecord[];
}

async function safeParseJson<T>(res: Response): Promise<T & { error?: string }> {
  const text = await res.text();
  if (!text) return {} as T & { error?: string };
  try {
    return JSON.parse(text) as T & { error?: string };
  } catch {
    return {
      error: `Server returned an unexpected response (HTTP ${res.status}).`,
    } as T & { error?: string };
  }
}

export async function fetchProjects(params: {
  search?: string;
  status?: string;
  sortBy?: "updatedAt" | "name" | "requests";
  sortOrder?: "asc" | "desc";
  page?: number;
  pageSize?: number;
}): Promise<ProjectsListResponse> {
  const sp = new URLSearchParams();
  if (params.search) sp.set("search", params.search);
  if (params.status) sp.set("status", params.status);
  if (params.sortBy) sp.set("sortBy", params.sortBy);
  if (params.sortOrder) sp.set("sortOrder", params.sortOrder);
  if (params.page) sp.set("page", String(params.page));
  if (params.pageSize) sp.set("pageSize", String(params.pageSize));

  const res = await fetch(`/api/projects?${sp.toString()}`, {
    cache: "no-store",
  });
  const data = await safeParseJson<ProjectsListResponse>(res);
  if (!res.ok) {
    throw new Error(data.error || `Failed to load projects (HTTP ${res.status}).`);
  }
  return data;
}

export async function createProjectApi(
  values: ProjectFormValues
): Promise<Project> {
  const res = await fetch("/api/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });
  const data = await safeParseJson<{ project?: Project }>(res);
  if (!res.ok || !data.project) {
    throw new Error(data.error || `Failed to create project (HTTP ${res.status}).`);
  }
  return data.project;
}

export async function updateProjectApi(
  id: string,
  values: Partial<ProjectFormValues>
): Promise<Project> {
  const res = await fetch(`/api/projects/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });
  const data = await safeParseJson<{ project?: Project }>(res);
  if (!res.ok || !data.project) {
    throw new Error(data.error || `Failed to update project (HTTP ${res.status}).`);
  }
  return data.project;
}

export async function deleteProjectApi(id: string): Promise<void> {
  const res = await fetch(`/api/projects/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  const data = await safeParseJson<{ ok?: boolean }>(res);
  if (!res.ok) {
    throw new Error(data.error || `Failed to delete project (HTTP ${res.status}).`);
  }
}

export async function fetchAnalyticsSummary(): Promise<AnalyticsSummaryResponse> {
  const res = await fetch("/api/analytics", { cache: "no-store" });
  const data = await safeParseJson<AnalyticsSummaryResponse>(res);
  if (!res.ok) {
    throw new Error(data.error || `Failed to load analytics (HTTP ${res.status}).`);
  }
  return data;
}
