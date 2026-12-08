import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({ className, interactive, ...props }: React.HTMLAttributes<HTMLDivElement> & { interactive?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-card border border-border bg-surface p-5 shadow-[0_1px_2px_rgb(0_0_0/0.04)]",
        interactive && "transition-[box-shadow,border-color] duration-200 hover:border-foreground/15 hover:shadow-md",
        className,
      )}
      {...props}
    />
  );
}
