import { cn } from "@/lib/utils";

export type EmptyArt = "journal" | "goals" | "steps" | "sleep" | "worry" | "records" | "notes" | "plan" | "inbox";

const stroke = { stroke: "var(--primary)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" } as const;

function Art({ kind }: { kind: EmptyArt }) {
  switch (kind) {
    case "journal":
      return (<>
        <rect x="34" y="14" width="52" height="62" rx="8" fill="var(--accent)" />
        <rect x="34" y="14" width="52" height="62" rx="8" {...stroke} />
        <path d="M44 34h32M44 44h32M44 54h20" {...stroke} />
        <path d="M82 60l14-14 6 6-14 14-8 2z" fill="var(--warm)" stroke="var(--primary)" strokeWidth={2} strokeLinejoin="round" />
      </>);
    case "goals":
      return (<>
        <path d="M10 76l32-40 18 22 14-16 36 34z" fill="var(--accent)" />
        <path d="M10 76l32-40 18 22 14-16 36 34z" {...stroke} />
        <path d="M74 42V16" {...stroke} />
        <path d="M74 16h16l-4 6 4 6H74" fill="var(--warm)" stroke="var(--primary)" strokeWidth={2} strokeLinejoin="round" />
      </>);
    case "steps":
      return (<>
        <path d="M18 76V62h22V48h22V34h22V20h14v56z" fill="var(--accent)" />
        <path d="M18 76V62h22V48h22V34h22V20h14v56z" {...stroke} />
        <circle cx="29" cy="52" r="4" fill="var(--warm)" stroke="var(--primary)" strokeWidth={2} />
      </>);
    case "sleep":
      return (<>
        <path d="M70 18a28 28 0 1 0 22 44A24 24 0 0 1 70 18z" fill="var(--warm)" />
        <path d="M70 18a28 28 0 1 0 22 44A24 24 0 0 1 70 18z" {...stroke} />
        <path d="M30 24v8M26 28h8M96 30v6M93 33h6" {...stroke} />
      </>);
    case "worry":
      return (<>
        <path d="M34 62a14 14 0 0 1 2-28 20 20 0 0 1 38-4 16 16 0 0 1 14 32z" fill="var(--accent)" />
        <path d="M34 62a14 14 0 0 1 2-28 20 20 0 0 1 38-4 16 16 0 0 1 14 32z" {...stroke} />
        <path d="M46 72v6M62 72v6M78 72v6" {...stroke} />
      </>);
    case "records":
      return (<>
        <rect x="24" y="28" width="56" height="40" rx="8" fill="var(--accent)" transform="rotate(-6 52 48)" />
        <rect x="40" y="22" width="56" height="40" rx="8" fill="var(--surface)" />
        <rect x="40" y="22" width="56" height="40" rx="8" {...stroke} />
        <path d="M50 36h36M50 46h22" {...stroke} />
        <circle cx="38" cy="72" r="3" fill="var(--warm)" stroke="var(--primary)" strokeWidth={2} />
      </>);
    case "notes":
      return (<>
        <path d="M22 22h50a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H44l-12 10v-10h-10a8 8 0 0 1-8-8V30a8 8 0 0 1 8-8z" fill="var(--accent)" transform="translate(0 -4)" />
        <path d="M22 22h50a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H44l-12 10v-10h-10a8 8 0 0 1-8-8V30a8 8 0 0 1 8-8z" {...stroke} transform="translate(0 -4)" />
        <path d="M86 40h12a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8h-4v8l-10-8H72" fill="var(--warm)" stroke="var(--primary)" strokeWidth={2} strokeLinejoin="round" />
      </>);
    case "plan":
      return (<>
        <rect x="26" y="20" width="68" height="56" rx="10" fill="var(--accent)" />
        <rect x="26" y="20" width="68" height="56" rx="10" {...stroke} />
        <path d="M26 36h68M44 14v12M76 14v12" {...stroke} />
        <circle cx="46" cy="54" r="5" fill="var(--warm)" stroke="var(--primary)" strokeWidth={2} />
        <path d="M60 54h20" {...stroke} />
      </>);
    default:
      return (<>
        <path d="M22 50l12-24h52l12 24v20a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6z" fill="var(--accent)" />
        <path d="M22 50l12-24h52l12 24v20a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6z" {...stroke} />
        <path d="M22 50h28l4 8h12l4-8h28" {...stroke} />
      </>);
  }
}

export function EmptyState({
  art, title, children, className,
}: { art: EmptyArt; title: string; children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center rounded-card border border-dashed border-border px-6 py-8 text-center", className)}>
      <svg viewBox="0 0 120 90" width="132" height="99" aria-hidden className="float" focusable="false">
        <Art kind={art} />
      </svg>
      <p className="mt-3 font-semibold">{title}</p>
      {children && <div className="mt-1 max-w-sm text-sm text-muted-foreground">{children}</div>}
    </div>
  );
}
