"use client";

import React from "react";
import { Toaster } from "sonner";
import { useTheme } from "@/components/theme-provider";

export function AppToaster() {
  const { theme } = useTheme();
  return (
    <Toaster
      position="bottom-right"
      theme={theme}
      richColors
      closeButton
      toastOptions={{
        style: {
          borderRadius: "12px",
          fontSize: "13px",
        },
      }}
    />
  );
}
