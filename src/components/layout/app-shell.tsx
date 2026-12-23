"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { CommandPalette } from "./command-palette";
import { CopilotDrawer } from "@/components/ai/copilot-drawer";
import { cn } from "@/lib/utils";

interface ShellContextValue {
  openCopilot: (prompt?: string) => void;
  openCommandPalette: () => void;
}

const ShellContext = createContext<ShellContextValue | undefined>(undefined);

export function useShell() {
  const ctx = useContext(ShellContext);
  if (!ctx) throw new Error("useShell must be used inside AppShell");
  return ctx;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);

  const openCopilot = (prompt?: string) => {
    if (prompt) setPendingPrompt(prompt);
    setCopilotOpen(true);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((o) => !o);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") {
        e.preventDefault();
        setCopilotOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <ShellContext.Provider
      value={{
        openCopilot,
        openCommandPalette: () => setCommandOpen(true),
      }}
    >
      <div className="min-h-screen bg-[var(--bg)] bg-surface-grid text-[var(--fg)]">
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onOpenCopilot={() => openCopilot()}
        />

        <div
          className={cn(
            "flex min-h-screen flex-col transition-[padding-left] duration-200 ease-out",
            sidebarCollapsed ? "lg:pl-[76px]" : "lg:pl-64"
          )}
        >
          <Topbar
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
            onOpenCommandPalette={() => setCommandOpen(true)}
            onOpenCopilot={() => openCopilot()}
          />

          <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
            {children}
          </main>
        </div>

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onOpenCopilot={openCopilot}
        />

        <CopilotDrawer
          open={copilotOpen}
          onClose={() => setCopilotOpen(false)}
          pendingPrompt={pendingPrompt}
          onClearPendingPrompt={() => setPendingPrompt(null)}
        />
      </div>
    </ShellContext.Provider>
  );
}
