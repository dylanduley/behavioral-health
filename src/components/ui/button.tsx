import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[background-color,opacity] active:opacity-90 disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:opacity-90",
        soft: "bg-accent text-foreground hover:bg-accent/70",
        danger: "bg-danger text-white hover:opacity-90",
        ghost: "hover:bg-muted",
        outline: "border border-border bg-surface text-foreground hover:bg-muted",
        light: "bg-white text-[#27392f] hover:bg-white/90",
        "outline-light": "border border-white/60 text-white hover:bg-white/10",
      },
      size: {
        md: "h-11 px-5 text-base",
        lg: "h-12 px-6 text-base",
        sm: "h-9 px-4 text-sm",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { buttonVariants };
