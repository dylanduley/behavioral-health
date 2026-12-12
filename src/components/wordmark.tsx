import { Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-[0.22em] font-display leading-none", className)}>
      {/* Centering on the line box sits the leaf too high next to the serif caps. */}
      <Leaf aria-hidden className="size-[0.78em] shrink-0 translate-y-[0.07em]" strokeWidth={2} />
      Steady
    </span>
  );
}
