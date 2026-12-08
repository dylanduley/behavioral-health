import { Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

/** The Steady logo: a leaf beside the name. Sized by the font size of its parent. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-[0.22em] font-display leading-none", className)}>
      {/* Nudged down: the serif's cap height sits below the line box centre, so a centred icon looks high. */}
      <Leaf aria-hidden className="size-[0.78em] shrink-0 translate-y-[0.07em]" strokeWidth={2} />
      Steady
    </span>
  );
}
