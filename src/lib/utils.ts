import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number, compact = false): string {
  if (compact) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number, compact = false): string {
  if (compact) {
    return new Intl.NumberFormat("en-US", {
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);
  }
  return new Intl.NumberFormat("en-US").format(value);
}

export interface CopilotResponse {
  content: string;
  metrics?: { label: string; value: string; delta: string; positive: boolean }[];
  suggestion?: string;
}

export function generateAIResponse(prompt: string): CopilotResponse {
  const q = prompt.toLowerCase();

  if (q.includes("revenue") || q.includes("mrr") || q.includes("forecast")) {
    return {
      content:
        "MRR is tracking at $148,420 (+18.4% MoM), driven primarily by Enterprise seat expansions and a 2.1% drop in logo churn. Based on current pipeline velocity, our AI model projects $164,800 MRR by next month with 91% confidence.",
      metrics: [
        { label: "Current MRR", value: "$148.4K", delta: "+18.4%", positive: true },
        { label: "30d Forecast", value: "$164.8K", delta: "+11.0%", positive: true },
        { label: "Net Retention", value: "126%", delta: "+4.2%", positive: true },
      ],
      suggestion: "Want me to draft an expansion campaign for the 14 high-intent Growth accounts?",
    };
  }

  if (q.includes("churn") || q.includes("risk") || q.includes("retention")) {
    return {
      content:
        "Churn risk is unusually low this week (1.8%), down from 2.4% last month. However, 3 mid-market accounts—Northstar Labs, Veloce Cloud, and Kinetix—show a >35% drop in API usage over the last 10 days. Proactive outreach is recommended.",
      metrics: [
        { label: "Logo Churn", value: "1.8%", delta: "-0.6%", positive: true },
        { label: "At-Risk Accounts", value: "3", delta: "$14.2K ARR", positive: false },
        { label: "Avg Health Score", value: "88/100", delta: "+3 pts", positive: true },
      ],
      suggestion: "I can trigger the 'Churn Rescue Playbook' workflow for these 3 accounts.",
    };
  }

  if (q.includes("token") || q.includes("cost") || q.includes("model") || q.includes("latency")) {
    return {
      content:
        "Total AI inference spend is $4,812 this billing cycle (12% under budget). Routing simple classification tasks from GPT-4o to Gemini Flash reduced average latency from 640ms to 290ms and saved ~$1,180/month.",
      metrics: [
        { label: "Inference Spend", value: "$4,812", delta: "-12% vs budget", positive: true },
        { label: "P95 Latency", value: "290 ms", delta: "-54%", positive: true },
        { label: "Cache Hit Rate", value: "41.6%", delta: "+7.8%", positive: true },
      ],
      suggestion: "Enable semantic caching on your Support Triage workflow to save an extra ~$420/mo.",
    };
  }

  if (q.includes("summary") || q.includes("brief") || q.includes("executive") || q.includes("report")) {
    return {
      content:
        "Executive Pulse Summary: Growth is accelerating ahead of Q4 targets. Active workspaces reached 2,841 (+14.2%), AI automation saved your team an estimated 312 hours this month, and gross margin improved to 82.4% thanks to smarter model routing.",
      metrics: [
        { label: "Active Workspaces", value: "2,841", delta: "+14.2%", positive: true },
        { label: "Hours Automated", value: "312 hrs", delta: "+28%", positive: true },
        { label: "Gross Margin", value: "82.4%", delta: "+2.1%", positive: true },
      ],
      suggestion: "Ask me to drill into 'Revenue forecast', 'Churn risks', or 'Model cost optimization'.",
    };
  }

  return {
    content: `I analyzed your live workspace telemetry for "${prompt}". Overall workspace health is strong (88/100) with 99.98% uptime, 2,841 active workspaces, and $148.4K MRR (+18.4% MoM). All 6 core AI workflows are running within normal latency bounds.`,
    metrics: [
      { label: "Health Score", value: "88/100", delta: "Optimal", positive: true },
      { label: "Success Rate", value: "99.4%", delta: "+0.3%", positive: true },
      { label: "API Uptime", value: "99.98%", delta: "30d SLA", positive: true },
    ],
    suggestion: "Try asking: 'Summarize Q4 revenue forecast', 'Which accounts are at churn risk?', or 'How can we reduce AI token costs?'",
  };
}
