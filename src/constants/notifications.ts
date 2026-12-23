export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
  type: "ai" | "billing" | "system";
}

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n-1",
    title: "AI Forecast Updated",
    description:
      "Monthly AI request projections updated based on your active workspace models.",
    time: "4m ago",
    unread: true,
    type: "ai",
  },
  {
    id: "n-2",
    title: "Usage Milestone Reached",
    description:
      "Your workspace crossed 140K automated AI actions this billing cycle.",
    time: "1h ago",
    unread: true,
    type: "system",
  },
  {
    id: "n-3",
    title: "Subscription Active",
    description:
      "PulseAI workspace plan is active with server-side security enabled.",
    time: "1d ago",
    unread: false,
    type: "billing",
  },
];
