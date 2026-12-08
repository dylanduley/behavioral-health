import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileMenu } from "@/components/home/mobile-menu";
import { Wordmark } from "@/components/wordmark";

type Page = "home" | "case-study" | "design-system";

const links: { href: string; label: string; page: Page }[] = [
  { href: "/", label: "Home", page: "home" },
  { href: "/case-study", label: "Case study", page: "case-study" },
  { href: "/design-system", label: "Design system", page: "design-system" },
];

const pill = "inline-flex h-11 items-center rounded-full px-5 transition-colors";

export function HomeNav({ current }: { current?: Page }) {
  return (
    <header className="relative">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-6">
        <Link href="/" className="text-3xl text-white" aria-label="Steady home"><Wordmark /></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 sm:flex">
          {links.map(({ href, label, page }) => (
            <Link
              key={href}
              href={href}
              aria-current={page === current ? "page" : undefined}
              className={`${pill} ${page === current ? "bg-white/15 text-white" : "text-white/90 hover:bg-white/10"}`}
            >
              {label}
            </Link>
          ))}
          <Link href="/welcome" className={`${pill} ml-1 bg-white font-medium text-[#27392f] hover:bg-white/90`}>
            Try the demo
          </Link>
          <ThemeToggle onDark className="ml-1" />
        </nav>
        <MobileMenu items={links.map(({ href, label, page }) => ({ href, label, current: page === current }))} />
      </div>
    </header>
  );
}
