"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  // Works for the window and for the app's own scrolling content pane (#main).
  useEffect(() => {
    const onScroll = (e: Event) => {
      const t = e.target;
      if (t === document) setVisible(window.scrollY > 600);
      else if (t instanceof HTMLElement && t.id === "main") setVisible(t.scrollTop > 600);
    };
    setVisible(window.scrollY > 600);
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => document.removeEventListener("scroll", onScroll, { capture: true });
  }, []);

  const toTop = () => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    const pane = document.getElementById("main");
    if (pane && pane.scrollTop > 0) pane.scrollTo({ top: 0, behavior });
    else window.scrollTo({ top: 0, behavior });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-20 right-4 z-20 inline-flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-black/20 ring-4 ring-background/80 transition-all duration-200 hover:brightness-110 md:bottom-6 md:right-6 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <ArrowUp aria-hidden size={18} />
    </button>
  );
}
