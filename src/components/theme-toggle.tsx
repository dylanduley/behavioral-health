"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { applyAppearance, readAppearance, saveAppearance } from "@/components/appearance-settings";
import { cn } from "@/lib/utils";

function isDark() {
  const root = document.documentElement;
  if (root.classList.contains("dark")) return true;
  if (root.classList.contains("light")) return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function ThemeToggle({ onDark, className, row }: { onDark?: boolean; className?: string; row?: boolean }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(isDark());
  }, []);

  const toggle = () => {
    const next = { ...readAppearance(), theme: isDark() ? ("light" as const) : ("dark" as const) };
    applyAppearance(next);
    saveAppearance(next);
    setDark(next.theme === "dark");
  };

  const Icon = dark ? Sun : Moon;
  if (row) {
    return (
      <button
        type="button"
        onClick={toggle}
        className={cn("flex h-12 w-full items-center gap-3 rounded-2xl px-4 text-left font-medium hover:bg-muted", className)}
      >
        <Icon aria-hidden size={18} />
        {dark ? "Light mode" : "Dark mode"}
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors",
        onDark ? "border-white/30 text-white hover:bg-white/10" : "border-border text-foreground hover:bg-muted",
        className,
      )}
    >
      <Icon key={dark ? "sun" : "moon"} aria-hidden size={18} className="pop" />
    </button>
  );
}
