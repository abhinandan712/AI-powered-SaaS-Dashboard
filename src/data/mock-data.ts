export type Timeframe = "7d" | "30d" | "90d" | "12m";

export interface KpiMetric {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
  isPositive: boolean;
  sublabel: string;
  sparkline: number[];
  icon: "revenue" | "users" | "ai" | "latency";
}

export interface RevenuePoint {
  date: string;
  mrr: number;
  forecast: number;
  aiRevenue: number;
}

export interface ModelUsagePoint {
  model: string;
  tokens: number;
  cost: number;
  latency: number;
  color: string;
}

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  impact: string;
  severity: "positive" | "warning" | "info";
  timestamp: string;
  actionLabel: string;
  prompt: string;
}

export interface AutomationEvent {
  id: string;
  workflow: string;
  customer: string;
  model: string;
  status: "Completed" | "Running" | "Warning" | "Queued";
  latency: string;
  tokens: string;
  cost: string;
  time: string;
}

export interface WorkflowItem {
  id: string;
  name: string;
  description: string;
  trigger: string;
  model: string;
  runsToday: number;
  successRate: number;
  avgLatency: string;
  monthlySavings: string;
  enabled: boolean;
  category: "Revenue" | "Support" | "Analytics" | "Operations";
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Admin" | "Engineer" | "Analyst";
  status: "Active" | "Invited";
  initials: string;
  color: string;
  lastActive: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
  type: "ai" | "billing" | "system";
}

export interface InvoiceItem {
  id: string;
  date: string;
  amount: string;
  status: "Paid" | "Pending";
  plan: string;
}

export interface ApiKeyItem {
  id: string;
  name: string;
  prefix: string;
  created: string;
  lastUsed: string;
  requests: string;
}

export const KPI_METRICS: KpiMetric[] = [
  {
    id: "mrr",
    label: "Monthly Recurring Revenue",
    value: "$148,420",
    delta: "+18.4%",
    trend: "up",
    isPositive: true,
    sublabel: "vs $125,350 last month",
    sparkline: [84, 92, 88, 102, 114, 118, 129, 136, 148],
    icon: "revenue",
  },
  {
    id: "workspaces",
    label: "Active Workspaces",
    value: "2,841",
    delta: "+14.2%",
    trend: "up",
    isPositive: true,
    sublabel: "312 upgraded this cycle",
    sparkline: [190, 204, 212, 224, 240, 248, 261, 274, 284],
    icon: "users",
  },
  {
    id: "ai-actions",
    label: "AI Automations Run",
    value: "1.42M",
    delta: "+34.6%",
    trend: "up",
    isPositive: true,
    sublabel: "312 team hours saved",
    sparkline: [62, 74, 80, 91, 98, 112, 121, 134, 142],
    icon: "ai",
  },
  {
    id: "latency",
    label: "Avg. P95 Latency",
    value: "290 ms",
    delta: "-24.8%",
    trend: "down",
    isPositive: true,
    sublabel: "Smart routing active",
    sparkline: [430, 410, 390, 372, 355, 330, 315, 302, 290],
    icon: "latency",
  },
];

export const REVENUE_DATA: Record<Timeframe, RevenuePoint[]> = {
  "7d": [
    { date: "Mon", mrr: 141200, forecast: 142000, aiRevenue: 44100 },
    { date: "Tue", mrr: 142800, forecast: 143500, aiRevenue: 45300 },
    { date: "Wed", mrr: 144100, forecast: 144800, aiRevenue: 46800 },
    { date: "Thu", mrr: 145600, forecast: 146200, aiRevenue: 47900 },
    { date: "Fri", mrr: 146900, forecast: 147500, aiRevenue: 49200 },
    { date: "Sat", mrr: 147650, forecast: 148900, aiRevenue: 50100 },
    { date: "Sun", mrr: 148420, forecast: 150200, aiRevenue: 51400 },
  ],
  "30d": [
    { date: "Nov 22", mrr: 125350, forecast: 126000, aiRevenue: 34200 },
    { date: "Nov 27", mrr: 128900, forecast: 129500, aiRevenue: 36800 },
    { date: "Dec 02", mrr: 132400, forecast: 133200, aiRevenue: 39100 },
    { date: "Dec 07", mrr: 137800, forecast: 138000, aiRevenue: 42500 },
    { date: "Dec 12", mrr: 141500, forecast: 142900, aiRevenue: 45600 },
    { date: "Dec 17", mrr: 145200, forecast: 147100, aiRevenue: 48400 },
    { date: "Dec 22", mrr: 148420, forecast: 151800, aiRevenue: 51400 },
  ],
  "90d": [
    { date: "Oct W1", mrr: 98400, forecast: 99000, aiRevenue: 22100 },
    { date: "Oct W3", mrr: 106200, forecast: 107500, aiRevenue: 25900 },
    { date: "Nov W1", mrr: 114800, forecast: 116000, aiRevenue: 29800 },
    { date: "Nov W3", mrr: 124600, forecast: 126200, aiRevenue: 34900 },
    { date: "Dec W1", mrr: 136900, forecast: 138400, aiRevenue: 41800 },
    { date: "Dec W3", mrr: 148420, forecast: 152900, aiRevenue: 51400 },
  ],
  "12m": [
    { date: "Jan", mrr: 42000, forecast: 43000, aiRevenue: 6400 },
    { date: "Feb", mrr: 48500, forecast: 49200, aiRevenue: 8200 },
    { date: "Mar", mrr: 56200, forecast: 57000, aiRevenue: 11100 },
    { date: "Apr", mrr: 64800, forecast: 65500, aiRevenue: 14200 },
    { date: "May", mrr: 72100, forecast: 73400, aiRevenue: 17900 },
    { date: "Jun", mrr: 81400, forecast: 82000, aiRevenue: 21500 },
    { date: "Jul", mrr: 89600, forecast: 91200, aiRevenue: 24800 },
    { date: "Aug", mrr: 98900, forecast: 100500, aiRevenue: 29100 },
    { date: "Sep", mrr: 109400, forecast: 111000, aiRevenue: 34000 },
    { date: "Oct", mrr: 121800, forecast: 123500, aiRevenue: 39600 },
    { date: "Nov", mrr: 134900, forecast: 136800, aiRevenue: 45200 },
    { date: "Dec", mrr: 148420, forecast: 153200, aiRevenue: 51400 },
  ],
};

export const MODEL_USAGE_DATA: ModelUsagePoint[] = [
  { model: "Gemini Flash", tokens: 48.2, cost: 840, latency: 210, color: "#059669" },
  { model: "GPT-4o", tokens: 26.5, cost: 1920, latency: 580, color: "#8b5cf6" },
  { model: "Claude 3.7", tokens: 19.8, cost: 1410, latency: 490, color: "#06b6d4" },
  { model: "Embeddings", tokens: 64.1, cost: 420, latency: 95, color: "#10b981" },
  { model: "Llama 3.3", tokens: 14.3, cost: 222, latency: 185, color: "#f59e0b" },
];

export const COHORT_RETENTION_DATA = [
  { month: "Jul", m1: 100, m2: 94, m3: 91, m4: 88 },
  { month: "Aug", m1: 100, m2: 95, m3: 92, m4: 90 },
  { month: "Sep", m1: 100, m2: 96, m3: 94, m4: 92 },
  { month: "Oct", m1: 100, m2: 97, m3: 95, m4: 93 },
  { month: "Nov", m1: 100, m2: 98, m3: 96, m4: 95 },
];

export const CHANNEL_ATTRIBUTION_DATA = [
  { name: "Organic / SEO", value: 38, revenue: "$56.4K", color: "#059669" },
  { name: "Product-Led Growth", value: 29, revenue: "$43.0K", color: "#06b6d4" },
  { name: "Enterprise Outbound", value: 21, revenue: "$31.2K", color: "#8b5cf6" },
  { name: "Partner Referrals", value: 12, revenue: "$17.8K", color: "#10b981" },
];

export const AI_INSIGHTS: AIInsight[] = [
  {
    id: "ins-1",
    title: "Expansion signal detected",
    description: "14 Growth-tier accounts crossed 85% of their monthly AI seat quota ahead of renewal.",
    impact: "+$12.4K Est. ARR",
    severity: "positive",
    timestamp: "8m ago",
    actionLabel: "Draft outreach",
    prompt: "Summarize the revenue forecast and expansion opportunity for high-intent accounts.",
  },
  {
    id: "ins-2",
    title: "Model routing opportunity",
    description: "Switching Support Triage v2 to Gemini Flash preserves 99.1% accuracy at 62% lower cost.",
    impact: "-$1,180 / mo",
    severity: "info",
    timestamp: "42m ago",
    actionLabel: "Inspect savings",
    prompt: "How can we reduce AI token costs and improve latency?",
  },
  {
    id: "ins-3",
    title: "Usage drop alert",
    description: "3 mid-market accounts show a >35% decline in automated workflow runs over 10 days.",
    impact: "$14.2K ARR at risk",
    severity: "warning",
    timestamp: "2h ago",
    actionLabel: "Analyze risk",
    prompt: "Which accounts are at churn risk right now?",
  },
];

export const AUTOMATION_EVENTS: AutomationEvent[] = [
  {
    id: "evt-1042",
    workflow: "Enterprise Lead Scorer",
    customer: "Acme Robotics",
    model: "Gemini Flash",
    status: "Completed",
    latency: "218 ms",
    tokens: "1,840",
    cost: "$0.004",
    time: "2 mins ago",
  },
  {
    id: "evt-1041",
    workflow: "Support Ticket Triage",
    customer: "Northstar Labs",
    model: "Claude 3.7",
    status: "Running",
    latency: "412 ms",
    tokens: "3,120",
    cost: "$0.018",
    time: "5 mins ago",
  },
  {
    id: "evt-1040",
    workflow: "Churn Rescue Playbook",
    customer: "Veloce Cloud",
    model: "GPT-4o",
    status: "Warning",
    latency: "1,240 ms",
    tokens: "6,480",
    cost: "$0.049",
    time: "14 mins ago",
  },
  {
    id: "evt-1039",
    workflow: "Weekly Executive Brief",
    customer: "Meridian Health",
    model: "Gemini Flash",
    status: "Completed",
    latency: "305 ms",
    tokens: "4,210",
    cost: "$0.009",
    time: "28 mins ago",
  },
  {
    id: "evt-1038",
    workflow: "Invoice Anomaly Audit",
    customer: "Strata Systems",
    model: "Llama 3.3",
    status: "Completed",
    latency: "174 ms",
    tokens: "2,090",
    cost: "$0.002",
    time: "41 mins ago",
  },
  {
    id: "evt-1037",
    workflow: "Knowledge Base Sync",
    customer: "Helios AI",
    model: "Embeddings",
    status: "Queued",
    latency: "—",
    tokens: "12,400",
    cost: "$0.006",
    time: "52 mins ago",
  },
];

export const INITIAL_WORKFLOWS: WorkflowItem[] = [
  {
    id: "wf-1",
    name: "Enterprise Lead Scorer",
    description: "Enriches inbound signups with firmographic data and assigns an AI conversion score in real time.",
    trigger: "Webhook · New Signup",
    model: "Gemini Flash",
    runsToday: 1428,
    successRate: 99.6,
    avgLatency: "218 ms",
    monthlySavings: "$3,400",
    enabled: true,
    category: "Revenue",
  },
  {
    id: "wf-2",
    name: "Support Ticket Triage",
    description: "Classifies urgency, extracts product entities, and drafts grounded replies directly inside Zendesk.",
    trigger: "Event · Ticket Created",
    model: "Claude 3.7",
    runsToday: 982,
    successRate: 98.9,
    avgLatency: "412 ms",
    monthlySavings: "$5,120",
    enabled: true,
    category: "Support",
  },
  {
    id: "wf-3",
    name: "Churn Rescue Playbook",
    description: "Detects declining usage patterns and notifies account owners with personalized outreach briefs.",
    trigger: "Schedule · Daily 08:00",
    model: "GPT-4o",
    runsToday: 124,
    successRate: 97.4,
    avgLatency: "610 ms",
    monthlySavings: "$8,900",
    enabled: true,
    category: "Revenue",
  },
  {
    id: "wf-4",
    name: "Weekly Executive Brief",
    description: "Synthesizes MRR, retention, funnel conversion, and support volume into a Slack digest.",
    trigger: "Schedule · Mon 09:00",
    model: "Gemini Flash",
    runsToday: 18,
    successRate: 100,
    avgLatency: "305 ms",
    monthlySavings: "$1,450",
    enabled: true,
    category: "Analytics",
  },
  {
    id: "wf-5",
    name: "Invoice Anomaly Audit",
    description: "Flags unusual usage spikes or billing discrepancies before monthly Stripe invoices finalize.",
    trigger: "Event · Pre-Invoice",
    model: "Llama 3.3",
    runsToday: 312,
    successRate: 99.8,
    avgLatency: "174 ms",
    monthlySavings: "$2,100",
    enabled: false,
    category: "Operations",
  },
  {
    id: "wf-6",
    name: "Semantic Knowledge Sync",
    description: "Automatically embeds product docs, changelogs, and resolved tickets into the vector index.",
    trigger: "Webhook · GitHub Merge",
    model: "Embeddings",
    runsToday: 465,
    successRate: 99.9,
    avgLatency: "95 ms",
    monthlySavings: "$980",
    enabled: true,
    category: "Operations",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "tm-1",
    name: "Maya Patel",
    email: "maya@pulseai.io",
    role: "Owner",
    status: "Active",
    initials: "MP",
    color: "bg-emerald-500",
    lastActive: "Online now",
  },
  {
    id: "tm-2",
    name: "Daniel Chen",
    email: "daniel@pulseai.io",
    role: "Admin",
    status: "Active",
    initials: "DC",
    color: "bg-violet-500",
    lastActive: "12m ago",
  },
  {
    id: "tm-3",
    name: "Sofia Morales",
    email: "sofia@pulseai.io",
    role: "Engineer",
    status: "Active",
    initials: "SM",
    color: "bg-cyan-500",
    lastActive: "1h ago",
  },
  {
    id: "tm-4",
    name: "Liam O'Connor",
    email: "liam@pulseai.io",
    role: "Analyst",
    status: "Invited",
    initials: "LO",
    color: "bg-emerald-500",
    lastActive: "Pending invite",
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n-1",
    title: "AI Forecast Updated",
    description: "Q4 MRR projection increased to $164,800 (+11.0%) with 91% confidence.",
    time: "4m ago",
    unread: true,
    type: "ai",
  },
  {
    id: "n-2",
    title: "Usage Milestone Reached",
    description: "Your workspace crossed 1.4M automated AI actions this billing cycle.",
    time: "1h ago",
    unread: true,
    type: "system",
  },
  {
    id: "n-3",
    title: "Invoice Paid — $499.00",
    description: "PulseAI Scale Plan renewed successfully on Visa ending in 4242.",
    time: "1d ago",
    unread: false,
    type: "billing",
  },
];

export const INVOICES: InvoiceItem[] = [
  { id: "INV-2026-12", date: "Dec 01, 2026", amount: "$499.00", status: "Paid", plan: "Scale Plan · Annual" },
  { id: "INV-2026-11", date: "Nov 01, 2026", amount: "$499.00", status: "Paid", plan: "Scale Plan · Annual" },
  { id: "INV-2026-10", date: "Oct 01, 2026", amount: "$499.00", status: "Paid", plan: "Scale Plan · Annual" },
  { id: "INV-2026-09", date: "Sep 01, 2026", amount: "$299.00", status: "Paid", plan: "Growth Plan · Monthly" },
];

export const INITIAL_API_KEYS: ApiKeyItem[] = [
  {
    id: "key-1",
    name: "Production Inference Gateway",
    prefix: "pk_live_9f4a••••••••3b82",
    created: "Oct 14, 2026",
    lastUsed: "2 mins ago",
    requests: "1.18M",
  },
  {
    id: "key-2",
    name: "Staging Evaluation Pipeline",
    prefix: "pk_test_2d7c••••••••9e10",
    created: "Nov 02, 2026",
    lastUsed: "3 hours ago",
    requests: "248K",
  },
];
