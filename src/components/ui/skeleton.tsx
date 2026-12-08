import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("rounded-card bg-muted bg-[linear-gradient(100deg,transparent_30%,var(--surface)_50%,transparent_70%)] bg-[length:200%_100%]", "animate-[sheen_1.6s_linear_infinite]", className)}
    />
  );
}
