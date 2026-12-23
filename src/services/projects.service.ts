/**
 * Projects Service Boundary
 * -------------------------
 * Provides realistic initial mock data and CRUD helpers.
 * Replace these methods with REST/GraphQL API calls when connecting a backend.
 */

import type { ActivityRecord, Project } from "@/types";

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "prj-1",
    name: "Enterprise Lead Scorer",
    description: "Scores inbound SaaS leads using firmographic signals and product intent.",
    status: "Active",
    priority: "High",
    model: "Gemini 2.5 Flash",
    requests: 48210,
    updatedAt: "2026-12-22",
    owner: "Maya Patel",
  },
  {
    id: "prj-2",
    name: "Support Ticket Triage",
    description: "Categorizes customer tickets, detects urgency, and drafts suggested responses.",
    status: "Active",
    priority: "High",
    model: "Claude 3.7 Sonnet",
    requests: 31420,
    updatedAt: "2026-12-21",
    owner: "Daniel Chen",
  },
  {
    id: "prj-3",
    name: "Onboarding Copilot",
    description: "Guides new workspace admins through integrations and initial setup steps.",
    status: "In Review",
    priority: "Medium",
    model: "GPT-4o",
    requests: 9840,
    updatedAt: "2026-12-20",
    owner: "Sofia Morales",
  },
  {
    id: "prj-4",
    name: "Weekly Executive Digest",
    description: "Summarizes MRR, churn risk, and feature adoption into a Monday morning brief.",
    status: "Active",
    priority: "Medium",
    model: "Gemini 2.5 Flash",
    requests: 14560,
    updatedAt: "2026-12-19",
    owner: "Maya Patel",
  },
  {
    id: "prj-5",
    name: "Contract Clause Reviewer",
    description: "Highlights non-standard procurement clauses and flags potential risks.",
    status: "Draft",
    priority: "Low",
    model: "Claude 3.7 Sonnet",
    requests: 1280,
    updatedAt: "2026-12-18",
    owner: "Liam O'Connor",
  },
  {
    id: "prj-6",
    name: "Knowledge Base Search",
    description: "Semantic vector search across product docs, changelogs, and FAQs.",
    status: "Active",
    priority: "High",
    model: "Llama 3.3 70B",
    requests: 26390,
    updatedAt: "2026-12-17",
    owner: "Sofia Morales",
  },
  {
    id: "prj-7",
    name: "Release Notes Generator",
    description: "Turns merged pull requests into customer-friendly changelog entries.",
    status: "Draft",
    priority: "Low",
    model: "Gemini 2.5 Flash",
    requests: 640,
    updatedAt: "2026-12-15",
    owner: "Daniel Chen",
  },
  {
    id: "prj-8",
    name: "Legacy Feedback Classifier",
    description: "Initial prototype replaced by Support Ticket Triage v2.",
    status: "Archived",
    priority: "Low",
    model: "Llama 3.3 70B",
    requests: 10200,
    updatedAt: "2026-11-28",
    owner: "Liam O'Connor",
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
    subtitle: "Updated by Sofia Morales",
    category: "project",
    timestamp: "42 mins ago",
  },
  {
    id: "act-3",
    title: "New workspace member invited",
    subtitle: "liam@pulseai.io added as Analyst",
    category: "user",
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

export const MONTHLY_USAGE_DATA = [
  { month: "Jul", requests: 48200, projects: 4, latency: 410, cost: 340 },
  { month: "Aug", requests: 61400, projects: 5, latency: 382, cost: 420 },
  { month: "Sep", requests: 78900, projects: 5, latency: 348, cost: 510 },
  { month: "Oct", requests: 94200, projects: 6, latency: 315, cost: 590 },
  { month: "Nov", requests: 118600, projects: 7, latency: 294, cost: 685 },
  { month: "Dec", requests: 142500, projects: 8, latency: 268, cost: 790 },
];

export const AI_MODEL_BREAKDOWN = [
  { model: "Gemini 2.5 Flash", requests: 63410, success: 99.7, avgMs: 214, color: "#059669" },
  { model: "Claude 3.7 Sonnet", requests: 32700, success: 99.4, avgMs: 428, color: "#0d9488" },
  { model: "Llama 3.3 70B", requests: 36590, success: 99.1, avgMs: 286, color: "#10b981" },
  { model: "GPT-4o", requests: 9840, success: 99.5, avgMs: 512, color: "#8b5cf6" },
];
