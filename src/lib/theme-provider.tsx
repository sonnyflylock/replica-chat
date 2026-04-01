"use client";

import { useEffect } from "react";
import { theme } from "./config";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;

    // Inject theme colors as CSS variables
    root.style.setProperty("--primary", theme.primary);
    root.style.setProperty("--primary-foreground", theme.primaryForeground);
    root.style.setProperty("--accent", theme.primary);
    root.style.setProperty("--accent-foreground", theme.primaryForeground);
  }, []);

  return <>{children}</>;
}
