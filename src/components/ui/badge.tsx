import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "danger" | "indigo" | "outline";
}

const variantClasses: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default:
    "bg-[var(--muted)] text-[var(--muted-fg)] border border-transparent",
  success:
    "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20",
  warning:
    "bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20",
  danger:
    "bg-red-500/10 text-red-700 dark:text-red-300 border border-red-500/20",
  indigo:
    "bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20",
  outline:
    "bg-transparent text-[var(--fg)] border border-[var(--border)]",
};

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap",
        variantClasses[variant],
        className
      )}
      {...props}
    />
  );
}
