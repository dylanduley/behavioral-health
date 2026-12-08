import Link from "next/link";
import { Wordmark } from "@/components/wordmark";

const credits = [
  ["Vitaly Gariev", "silverkblack"],
  ["Kelly Sikkema", "kellysikkema"],
  ["Henry Xu", "henry2cute"],
  ["sirasit gullasu", "birchphotographer_26"],
  ["Svitlana", "kekse_und_ich"],
  ["Plasmanica Generator", "plasmanicagenerator"],
  ["Viktor Forgacs", "sonance"],
] as const;

export function HomeFooter() {
  return (
    <footer className="mt-20 md:mt-28 border-t border-border bg-muted/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-2xl"><Wordmark /></p>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            A CBT companion for between-session work. Portfolio demo with synthetic data. Not for clinical use.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Photos by{" "}
            {credits.map(([name, handle], i) => (
              <span key={handle}>
                <a className="underline underline-offset-4" href={`https://unsplash.com/@${handle}`} target="_blank" rel="noopener noreferrer">{name}</a>
                {i < credits.length - 2 ? ", " : i === credits.length - 2 ? " and " : ""}
              </span>
            ))}{" "}
            on Unsplash.
          </p>
          <p className="mt-4 text-sm">
            In crisis? <a href="tel:988" className="font-medium underline underline-offset-4">Call or text 988</a> (US). In immediate danger, call 911.
          </p>
        </div>
        <nav aria-label="Explore">
          <p className="text-sm font-semibold">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link className="hover:text-foreground hover:underline" href="/case-study">Design case study</Link></li>
            <li><Link className="hover:text-foreground hover:underline" href="/design-system">Design system</Link></li>
            <li><Link className="hover:text-foreground hover:underline" href="/learn">Learn articles</Link></li>
          </ul>
        </nav>
        <nav aria-label="Demo">
          <p className="text-sm font-semibold">Demo</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link className="hover:text-foreground hover:underline" href="/welcome">Client onboarding</Link></li>
            <li><Link className="hover:text-foreground hover:underline" href="/today">Client app</Link></li>
            <li><Link className="hover:text-foreground hover:underline" href="/dashboard">Therapist dashboard</Link></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
