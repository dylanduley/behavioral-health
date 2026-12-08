"use client";

import { BookMarked, ClipboardList, Settings, Users } from "lucide-react";
import { AppShell, type ShellConfig } from "@/components/app-shell";
import { ToastProvider } from "@/components/toast";
import { StoreProvider } from "@/lib/store";

const config: ShellConfig = {
  home: "/dashboard",
  switchTo: { href: "/today", label: "Switch to client view" },
  role: "For clinicians",
  groups: [
    { label: "Clients", items: [
      { href: "/dashboard", label: "Caseload", icon: Users, match: ["/dashboard", "/clients"] },
      { href: "/assignments", label: "Assignments", icon: ClipboardList },
    ] },
    { label: "Practice", items: [
      { href: "/library", label: "Library", icon: BookMarked },
      { href: "/settings", label: "Settings", icon: Settings },
    ] },
  ],
  tabs: ["/dashboard", "/assignments", "/library", "/settings"],
  profile: { href: "/settings", initials: "DT", name: "Dr. Demo Therapist", detail: "Clinician view" },
};

export function TherapistShell({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <ToastProvider>
        <AppShell config={config}>{children}</AppShell>
      </ToastProvider>
    </StoreProvider>
  );
}
