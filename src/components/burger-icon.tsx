import { cn } from "@/lib/utils";

export function BurgerIcon({ open }: { open: boolean }) {
  const line = "absolute left-0 h-0.5 w-5 rounded-full bg-current transition-[transform,opacity] duration-300 ease-out";
  return (
    <span aria-hidden className="relative block h-3.5 w-5">
      <span className={cn(line, "top-0", open && "translate-y-[6px] rotate-45")} />
      <span className={cn(line, "top-[6px]", open && "scale-x-0 opacity-0")} />
      <span className={cn(line, "top-[12px]", open && "-translate-y-[6px] -rotate-45")} />
    </span>
  );
}
