"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { ArrowLeftRight, LogOut, type LucideIcon } from "lucide-react";
import { BurgerIcon } from "@/components/burger-icon";
import { eyebrow } from "@/components/page-header";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import { Wordmark } from "@/components/wordmark";

export type NavItem = { href: string; label: string; icon: LucideIcon; match?: string[] };
export type NavGroup = { label: string; items: NavItem[] };

export interface ShellConfig {
  /** Where the logo goes: the role's own home page. */
  home: string;
  /** Short role name shown under the logo, e.g. "Client app". */
  role: string;
  groups: NavGroup[];
  /** Hrefs shown in the phone tab bar (4 or 5). Everything is also in the menu. */
  tabs: string[];
  profile: { href: string; initials: string; name: string; detail: string };
  /** The other side of the demo. */
  switchTo: { href: string; label: string };
  /** Optional extra element for the top of the footer, e.g. a crisis line. */
  footerExtra?: React.ReactNode;
  /** Optional extra element in the phone top bar, left of the menu button. */
  mobileExtra?: React.ReactNode;
}

function useActive() {
  const pathname = usePathname();
  return (item: NavItem) =>
    (item.match ?? [item.href]).some((m) => pathname === m || pathname.startsWith(`${m}/`));
}

function NavLinks({ groups, onNavigate }: { groups: NavGroup[]; onNavigate?: () => void }) {
  const isActive = useActive();
  return (
    <div className="space-y-6">
      {groups.map((g) => (
        <div key={g.label}>
          <p className={cn(eyebrow, "px-3")}>{g.label}</p>
          <ul className="mt-2 space-y-0.5">
            {g.items.map((item) => {
              const active = isActive(item);
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex h-11 items-center gap-3 rounded-xl px-3 text-[0.95rem] transition-colors",
                      active ? "bg-accent font-semibold text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                  >
                    <Icon aria-hidden size={18} className={active ? "text-primary" : undefined} />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Footer({ config, onNavigate }: { config: ShellConfig; onNavigate?: () => void }) {
  const pathname = usePathname();
  const { profile } = config;
  const onProfile = pathname === profile.href;
  return (
    <div className="space-y-1 border-t border-border pt-4">
      {config.footerExtra && <div className="px-3 pb-2">{config.footerExtra}</div>}
      <Link
        href={profile.href}
        onClick={onNavigate}
        aria-current={onProfile ? "page" : undefined}
        className={cn("flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-muted", onProfile && "bg-accent")}
      >
        <span aria-hidden className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-primary ring-1 ring-border">
          {profile.initials}
        </span>
        <span className="min-w-0 text-sm leading-tight">
          <span className="block truncate font-medium">{profile.name}</span>
          <span className="block truncate text-muted-foreground">{profile.detail}</span>
        </span>
      </Link>
      <Link href={config.switchTo.href} onClick={onNavigate} className="flex h-11 items-center gap-3 rounded-xl px-3 text-[0.95rem] text-muted-foreground hover:bg-muted hover:text-foreground">
        <ArrowLeftRight aria-hidden size={18} /> {config.switchTo.label}
      </Link>
      <Link href="/" onClick={onNavigate} className="flex h-11 items-center gap-3 rounded-xl px-3 text-[0.95rem] text-muted-foreground hover:bg-muted hover:text-foreground">
        <LogOut aria-hidden size={18} /> Exit demo
      </Link>
      <p className="px-3 pt-2 text-xs leading-snug text-muted-foreground">Demo with synthetic data. Not for clinical use.</p>
    </div>
  );
}

function Brand({ config, onDark }: { config: ShellConfig; onDark?: boolean }) {
  return (
    <Link href={config.home} className="block leading-none [text-shadow:0_1px_6px_rgb(0_0_0/0.25)]">
      <Wordmark className="text-2xl" />
      <span className={cn("mt-1 block pl-[1.5rem] text-xs font-medium uppercase tracking-widest", onDark ? "text-white/90" : "text-muted-foreground")}>{config.role}</span>
    </Link>
  );
}

function MobileMenu({ config, onDark }: { config: ShellConfig; onDark?: boolean }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        className={cn("inline-flex size-10 items-center justify-center rounded-full border transition-colors", onDark ? "border-white/40 text-white hover:bg-white/10" : "border-border bg-surface hover:bg-muted")}
      >
        <BurgerIcon open={open} />
      </button>
      <nav
        id={id}
        aria-label="Menu"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "fixed inset-x-0 bottom-0 top-20 z-30 overflow-y-auto bg-background px-4 text-foreground pb-10 pt-6 transition-[opacity,transform,visibility] duration-300 ease-out md:hidden",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
          <NavLinks groups={config.groups} onNavigate={() => setOpen(false)} />
          <div className="mt-6 border-t border-border pt-4">
            <ThemeToggle row />
          </div>
          <div className="mt-2">
            <Footer config={config} onNavigate={() => setOpen(false)} />
          </div>
      </nav>
    </>
  );
}

export function AppShell({ config, children }: { config: ShellConfig; children: React.ReactNode }) {
  const pathname = usePathname();
  const isActive = useActive();
  const all = config.groups.flatMap((g) => g.items);
  const tabs = config.tabs.map((h) => all.find((i) => i.href === h)).filter((i): i is NavItem => Boolean(i));

  return (
    <>
      {/* Phone top bar */}
      <header className="texture sticky top-0 z-30 flex h-20 items-center justify-between gap-3 px-5 text-white shadow-[0_1px_0_rgb(0_0_0/0.08)] md:hidden">
        {/* Extra shade so the logo and labels read clearly over the texture */}
        <span aria-hidden className="pointer-events-none absolute inset-0 -z-[1] bg-[#16301f]/45" />
        <Brand config={config} onDark />
        <div className="flex items-center gap-2">
          {config.mobileExtra}
          <MobileMenu config={config} onDark />
        </div>
      </header>

      {/* Desktop: the window never scrolls. The sidebar is fixed and only the content pane scrolls. */}
      <div className="md:fixed md:inset-0 md:flex md:overflow-clip">
        {/* Desktop sidebar, identical in both views */}
        <aside className="hidden w-72 shrink-0 overflow-clip overscroll-none p-4 pr-0 md:block">
          <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
            <div className="texture flex items-start justify-between gap-3 px-5 py-5 text-white">
              <span aria-hidden className="pointer-events-none absolute inset-0 -z-[1] bg-[#16301f]/45" />
              <Brand config={config} onDark />
              <ThemeToggle onDark />
            </div>
            <nav aria-label="Primary" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-5">
              <NavLinks groups={config.groups} />
            </nav>
            <div className="px-3 pb-3">
              <Footer config={config} />
            </div>
          </div>
        </aside>

        <main id="main" key={pathname} tabIndex={0} className="rise scroll-area focus-visible:outline-none min-w-0 flex-1 px-4 pb-28 pt-6 md:h-full md:min-h-0 md:overflow-y-auto md:overscroll-contain md:px-10 md:pb-16 md:pt-10 xl:px-14">
          <div className="w-full max-w-[1440px]">{children}</div>
        </main>
      </div>

      {/* Phone tab bar */}
      <nav aria-label="Primary" className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        <ul className="mx-auto flex max-w-xl">
          {tabs.map((item) => {
            const active = isActive(item);
            const Icon = item.icon;
            return (
              <li key={item.href} className="flex-1">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn("flex flex-col items-center gap-1 py-2.5 text-xs", active ? "font-semibold text-primary" : "text-muted-foreground")}
                >
                  <Icon aria-hidden size={22} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
