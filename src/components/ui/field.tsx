import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn("block text-sm font-medium", className)} {...props} />;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  function Textarea({ className, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        className={cn(
          "mt-2 min-h-28 w-full rounded-2xl border border-border bg-surface px-4 py-3 text-base transition-colors placeholder:text-muted-foreground hover:border-foreground/30 focus:border-primary",
          className,
        )}
        {...props}
      />
    );
  },
);

export function TextInput({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn("mt-2 h-12 w-full rounded-2xl border border-border bg-surface px-4 text-base transition-colors placeholder:text-muted-foreground hover:border-foreground/30 focus:border-primary", className)}
      {...props}
    />
  );
}

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & { wrapperClassName?: string };

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select({ className, wrapperClassName, children, ...props }, ref) {
  return (
    <div className={cn("relative", wrapperClassName)}>
      <select
        ref={ref}
        className={cn("h-12 w-full appearance-none rounded-2xl border border-border bg-surface pl-4 pr-11 text-base transition-colors hover:border-foreground/30 focus:border-primary", className)}
        {...props}
      >
        {children}
      </select>
      <ChevronDown aria-hidden size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
});

export function Slider({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input type="range" className={cn("mt-2 h-8 w-full accent-[var(--primary)]", className)} {...props} />;
}

interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { selected?: boolean }

export function Chip({ selected, className, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        "inline-flex h-9 items-center rounded-full border px-4 text-sm transition-colors",
        selected ? "border-primary bg-primary text-primary-foreground" : "border-border bg-surface hover:bg-muted",
        className,
      )}
      {...props}
    />
  );
}

export function Switch({
  checked,
  onChange,
  label,
}: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn("relative h-[30px] w-[50px] shrink-0 rounded-full transition-colors", checked ? "bg-primary" : "bg-muted-foreground/35")}
    >
      <span
        className={cn(
          "absolute top-[3px] size-6 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.25)] transition-all",
          checked ? "left-[23px]" : "left-[3px]",
        )}
      />
    </button>
  );
}

/** iOS-style segmented control. */
export function Segmented<T extends string | number>({
  label,
  value,
  options,
  onChange,
  className,
}: {
  label: string;
  value: T;
  options: readonly (readonly [T, string])[];
  onChange: (v: T) => void;
  className?: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className={cn("inline-flex rounded-full bg-muted p-1", className)}>
      {options.map(([v, text]) => {
        const on = v === value;
        return (
          <button
            key={String(v)}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(v)}
            className={cn(
              "h-8 rounded-full px-3.5 text-sm transition-colors",
              on ? "bg-surface font-semibold text-foreground shadow-[0_1px_3px_rgb(0_0_0/0.12)]" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {text}
          </button>
        );
      })}
    </div>
  );
}
