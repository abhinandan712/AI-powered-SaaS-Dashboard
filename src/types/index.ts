export type ProjectStatus = "Active" | "Draft" | "In Review" | "Archived";

export type ProjectPriority = "High" | "Medium" | "Low";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  model: string;
  requests: number;
  updatedAt: string;
  owner: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
  error?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  company: string;
  bio: string;
}

export interface NotificationPrefs {
  aiAlerts: boolean;
  weeklyDigest: boolean;
  projectUpdates: boolean;
  securityEmails: boolean;
}

export interface ActivityRecord {
  id: string;
  title: string;
  subtitle: string;
  category: "project" | "ai" | "user" | "system";
  timestamp: string;
}
