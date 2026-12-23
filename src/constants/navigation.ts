export const APP_NAME = "PulseAI";
export const APP_TAGLINE = "AI Operations & Project Intelligence";

export const DASHBOARD_NAV = [
  { href: "/dashboard", label: "Dashboard", icon: "dashboard" as const },
  { href: "/assistant", label: "AI Assistant", icon: "assistant" as const },
  { href: "/projects", label: "Projects", icon: "projects" as const },
  { href: "/analytics", label: "Analytics", icon: "analytics" as const },
  { href: "/settings", label: "Settings", icon: "settings" as const },
];

export const LANDING_NAV = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#testimonials", label: "Testimonials" },
];

export const SUGGESTED_PROMPTS = [
  "Summarize my active projects and priorities",
  "Draft a product launch checklist for Q1",
  "How can we reduce AI API latency and cost?",
  "Write a concise status update for stakeholders",
];

export const AVAILABLE_MODELS = [
  "Gemini 2.5 Flash",
  "GPT-4o",
  "Claude 3.7 Sonnet",
  "Llama 3.3 70B",
];
