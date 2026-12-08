"use client";

import { BookOpen, CalendarDays, ShieldCheck, Dumbbell, GraduationCap, Home, MessageCircle, Target, TrendingUp } from "lucide-react";
import { AppShell, type ShellConfig } from "@/components/app-shell";
import { ToastProvider } from "@/components/toast";
import { StoreProvider } from "@/lib/store";

const config: ShellConfig = {
  home: "/today",
  switchTo: { href: "/dashboard", label: "Switch to therapist view" },
  role: "Client app",
  groups: [
    { label: "Daily", items: [
      { href: "/today", label: "Today", icon: Home },
      { href: "/journal", label: "Journal", icon: BookOpen },
      { href: "/progress", label: "Progress", icon: TrendingUp },
    ] },
    { label: "Practice", items: [
      { href: "/exercises", label: "Exercises", icon: Dumbbell },
      { href: "/goals", label: "Goals", icon: Target },
      { href: "/learn", label: "Learn", icon: GraduationCap },
    ] },
    { label: "Care team", items: [
      { href: "/sessions", label: "Sessions", icon: CalendarDays },
      { href: "/messages", label: "Messages", icon: MessageCircle },
      { href: "/profile#sharing", label: "What I share", icon: ShieldCheck, match: [] },
    ] },
  ],
  tabs: ["/today", "/exercises", "/journal", "/progress", "/messages"],
  profile: { href: "/profile", initials: "AR", name: "Alex Rivera", detail: "Profile and sharing" },
};

export function ClientShell({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <ToastProvider>
        <AppShell config={config}>{children}</AppShell>
      </ToastProvider>
    </StoreProvider>
  );
}
