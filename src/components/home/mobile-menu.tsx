"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import { BurgerIcon } from "@/components/burger-icon";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import { Wordmark } from "@/components/wordmark";

type Item = { href: string; label: string; current: boolean };

/** Phone menu for the marketing pages: a full-screen green sheet. */
export function MobileMenu({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();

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

  const toggleButton = (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={id}
      aria-label={open ? "Close menu" : "Open menu"}
      onClick={() => setOpen((o) => !o)}
      className="inline-flex size-11 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <BurgerIcon open={open} />
    </button>
  );

  return (
    <div className="sm:hidden">
      {toggleButton}
      <div
        id={id}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "texture fixed inset-0 z-50 flex flex-col text-white transition-[opacity,visibility] duration-300 ease-out",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
          <div className="flex h-20 shrink-0 items-center justify-between px-5">
            <Link href="/" onClick={() => setOpen(false)} className="text-3xl"><Wordmark /></Link>
            {toggleButton}
          </div>
          <nav aria-label="Main" className={cn("flex flex-1 flex-col overflow-y-auto px-5 pb-8 pt-6 transition-transform duration-300 ease-out", open ? "translate-y-0" : "-translate-y-3")}>
            <ul className="divide-y divide-white/15 border-y border-white/15">
              {items.map(({ href, label, current }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={current ? "page" : undefined}
                    className={cn("flex items-center justify-between py-5 font-display text-3xl", current ? "text-white" : "text-white/85 hover:text-white")}
                  >
                    {label}
                    {current ? <span className="text-sm font-sans font-medium text-white/90">You are here</span> : <ArrowRight aria-hidden size={22} className="text-white/60" />}
                  </Link>
                </li>
              ))}
            </ul>
            <ThemeToggle row className="mt-4 -mx-2 w-auto px-2 text-white hover:bg-white/10" />
            <div className="mt-auto space-y-3 pt-8">
              <Link href="/welcome" onClick={() => setOpen(false)} className="flex h-14 items-center justify-center rounded-full bg-white text-lg font-medium text-[#27392f]">
                Try the demo
              </Link>
              <p className="text-center text-sm text-white/75">Free, no sign-up. Synthetic data only.</p>
            </div>
          </nav>
      </div>
    </div>
  );
}
