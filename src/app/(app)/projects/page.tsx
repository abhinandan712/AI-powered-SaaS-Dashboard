"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Plus,
  Search,
  LayoutGrid,
  List,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  AlertCircle,
  RotateCcw,
} from "lucide-react";
import { toast } from "sonner";
import type { Project, ProjectStatus } from "@/types";
import type { ProjectFormValues } from "@/lib/validations";
import {
  createProjectApi,
  deleteProjectApi,
  fetchProjects,
  updateProjectApi,
} from "@/services/projects.service";
import { ProjectModal } from "@/components/projects/project-modal";
import { Modal } from "@/components/ui/modal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { cn, formatNumber } from "@/lib/utils";

const STATUS_BADGE: Record<
  ProjectStatus,
  "success" | "indigo" | "warning" | "default"
> = {
  Active: "success",
  "In Review": "indigo",
  Draft: "warning",
  Archived: "default",
};

const PAGE_SIZE = 6;
type SortField = "updatedAt" | "name" | "requests";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [view, setView] = useState<"cards" | "table">("cards");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortField>("updatedAt");
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [deleting, setDeleting] = useState<Project | null>(null);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchProjects({
        search,
        status: statusFilter,
        sortBy,
        page,
        pageSize: PAGE_SIZE,
      });
      setProjects(res.items);
      setTotal(res.total);
      setTotalPages(res.totalPages);
      if (res.page !== page) setPage(res.page);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load projects."
      );
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, sortBy, page]);

  useEffect(() => {
    const timer = setTimeout(loadProjects, 120);
    return () => clearTimeout(timer);
  }, [loadProjects]);

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (p: Project) => {
    setEditing(p);
    setModalOpen(true);
  };

  const handleSave = async (values: ProjectFormValues) => {
    try {
      if (editing) {
        await updateProjectApi(editing.id, values);
        toast.success(`Updated "${values.name}"`);
      } else {
        await createProjectApi(values);
        toast.success(`Created "${values.name}"`);
        setPage(1);
      }
      setModalOpen(false);
      setEditing(null);
      await loadProjects();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Unable to save project."
      );
    }
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    try {
      await deleteProjectApi(deleting.id);
      toast.success(`Deleted "${deleting.name}"`);
      setDeleting(null);
      await loadProjects();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Unable to delete project."
      );
    }
  };

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--fg)]">
            Projects
          </h1>
          <p className="mt-1 text-sm text-[var(--muted-fg)]">
            Organize, filter, and manage workspace AI initiatives via REST API.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-fg)]" />
          <Input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="pl-9 h-9"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="h-9 w-36 text-xs"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="In Review">In Review</option>
            <option value="Draft">Draft</option>
            <option value="Archived">Archived</option>
          </Select>

          <Select
            aria-label="Sort projects"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortField)}
            className="h-9 w-40 text-xs"
          >
            <option value="updatedAt">Sort: Latest</option>
            <option value="name">Sort: Name (A–Z)</option>
            <option value="requests">Sort: Most Requests</option>
          </Select>

          <div className="flex items-center rounded-lg border border-[var(--border)] bg-[var(--card)] p-0.5">
            <button
              type="button"
              onClick={() => setView("cards")}
              aria-label="Card view"
              className={cn(
                "rounded-md p-1.5 transition-colors cursor-pointer",
                view === "cards"
                  ? "bg-emerald-600 text-white"
                  : "text-[var(--muted-fg)] hover:text-[var(--fg)]"
              )}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setView("table")}
              aria-label="Table view"
              className={cn(
                "rounded-md p-1.5 transition-colors cursor-pointer",
                view === "table"
                  ? "bg-emerald-600 text-white"
                  : "text-[var(--muted-fg)] hover:text-[var(--fg)]"
              )}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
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
            <Button variant="secondary" size="sm" onClick={loadProjects}>
              <RotateCcw className="h-3.5 w-3.5" />
              Retry
            </Button>
          </div>
        </Card>
      )}

      {/* Loading Skeleton */}
      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="p-5 animate-pulse space-y-3">
              <div className="h-4 w-40 rounded bg-[var(--muted)]" />
              <div className="h-3 w-full rounded bg-[var(--muted)]" />
              <div className="h-3 w-2/3 rounded bg-[var(--muted)]" />
              <div className="h-6 w-24 rounded-full bg-[var(--muted)]" />
            </Card>
          ))}
        </div>
      ) : projects.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-16 text-center">
          <FolderOpen className="h-10 w-10 text-[var(--muted-fg)]" />
          <h3 className="mt-3 text-sm font-semibold text-[var(--fg)]">
            No matching projects
          </h3>
          <p className="mt-1 text-xs text-[var(--muted-fg)]">
            Try adjusting your search or filter criteria, or create a new
            project.
          </p>
          <Button className="mt-4" size="sm" onClick={openCreate}>
            <Plus className="h-3.5 w-3.5" />
            Create Project
          </Button>
        </Card>
      ) : view === "cards" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((p) => (
            <Card
              key={p.id}
              className="flex flex-col p-5 hover:border-emerald-500/40 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-[var(--fg)]">
                    {p.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-[var(--muted-fg)]">
                    Owner: {p.owner}
                  </p>
                </div>
                <Badge variant={STATUS_BADGE[p.status]}>{p.status}</Badge>
              </div>

              <p className="mt-3 flex-1 text-xs leading-relaxed text-[var(--muted-fg)]">
                {p.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px]">
                <Badge variant="outline">{p.model}</Badge>
                <Badge variant={p.priority === "High" ? "danger" : "default"}>
                  {p.priority} Priority
                </Badge>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs">
                <span className="text-[var(--muted-fg)]">
                  <strong className="text-[var(--fg)] font-mono">
                    {formatNumber(p.requests)}
                  </strong>{" "}
                  requests
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={`Edit ${p.name}`}
                    onClick={() => openEdit(p)}
                    className="rounded-lg p-1.5 text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${p.name}`}
                    onClick={() => setDeleting(p)}
                    className="rounded-lg p-1.5 text-[var(--muted-fg)] hover:bg-rose-500/10 hover:text-rose-500 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--muted)]/50 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-fg)]">
                  <th className="px-5 py-3">Project</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Model</th>
                  <th className="px-4 py-3 text-right">Requests</th>
                  <th className="px-4 py-3">Updated</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {projects.map((p) => (
                  <tr
                    key={p.id}
                    className="hover:bg-[var(--muted)]/40 transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-[var(--fg)]">{p.name}</p>
                      <p className="text-[11px] text-[var(--muted-fg)]">
                        {p.owner}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge variant={STATUS_BADGE[p.status]}>{p.status}</Badge>
                    </td>
                    <td className="px-4 py-3.5 text-[var(--muted-fg)]">
                      {p.priority}
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge variant="outline">{p.model}</Badge>
                    </td>
                    <td className="px-4 py-3.5 text-right font-medium text-[var(--fg)] tabular-nums font-mono">
                      {formatNumber(p.requests)}
                    </td>
                    <td className="px-4 py-3.5 text-[var(--muted-fg)] whitespace-nowrap">
                      {p.updatedAt}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        aria-label={`Edit ${p.name}`}
                        onClick={() => openEdit(p)}
                        className="rounded-lg p-1.5 text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--fg)] cursor-pointer mr-1"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${p.name}`}
                        onClick={() => setDeleting(p)}
                        className="rounded-lg p-1.5 text-[var(--muted-fg)] hover:bg-rose-500/10 hover:text-rose-500 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Pagination */}
      {total > PAGE_SIZE && (
        <div className="flex items-center justify-between text-xs text-[var(--muted-fg)]">
          <span>
            Showing{" "}
            <strong className="text-[var(--fg)]">
              {(page - 1) * PAGE_SIZE + 1}–
              {Math.min(page * PAGE_SIZE, total)}
            </strong>{" "}
            of <strong className="text-[var(--fg)]">{total}</strong> projects
          </span>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Prev
            </Button>
            <span className="font-medium text-[var(--fg)]">
              {page} / {totalPages}
            </span>
            <Button
              variant="secondary"
              size="sm"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      )}

      {/* Create / Edit Modal */}
      <ProjectModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        initialProject={editing}
        onSave={handleSave}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        title="Delete project?"
        description={`This will permanently remove "${deleting?.name}" from your workspace.`}
        className="max-w-sm"
      >
        <div className="flex items-center justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={() => setDeleting(null)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}
