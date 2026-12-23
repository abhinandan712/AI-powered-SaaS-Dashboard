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
  const data = (await res.json()) as ProjectsListResponse & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || "Failed to load projects.");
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
  const data = (await res.json()) as { project?: Project; error?: string };
  if (!res.ok || !data.project) {
    throw new Error(data.error || "Failed to create project.");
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
  const data = (await res.json()) as { project?: Project; error?: string };
  if (!res.ok || !data.project) {
    throw new Error(data.error || "Failed to update project.");
  }
  return data.project;
}

export async function deleteProjectApi(id: string): Promise<void> {
  const res = await fetch(`/api/projects/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  const data = (await res.json()) as { ok?: boolean; error?: string };
  if (!res.ok) {
    throw new Error(data.error || "Failed to delete project.");
  }
}

export async function fetchAnalyticsSummary(): Promise<AnalyticsSummaryResponse> {
  const res = await fetch("/api/analytics", { cache: "no-store" });
  const data = (await res.json()) as AnalyticsSummaryResponse & {
    error?: string;
  };
  if (!res.ok) {
    throw new Error(data.error || "Failed to load analytics.");
  }
  return data;
}
