import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { SiteShell } from "@/components/home/site-shell";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <SiteShell>
    <main className="mx-auto max-w-lg px-6 py-20 text-center">
      <p className="text-sm font-medium text-primary">404</p>
      <h1 className="mt-2 font-display text-4xl">We couldn&apos;t find that page</h1>
      <EmptyState className="mt-8" art="inbox" title="Nothing here">It may have moved. Head back and pick up where you left off.</EmptyState>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className={buttonVariants({ variant: "soft" })}>Home</Link>
        <Link href="/today" className={buttonVariants()}>Client app</Link>
        <Link href="/dashboard" className={buttonVariants({ variant: "outline" })}>Therapist app</Link>
      </div>
    </main>
    </SiteShell>
  );
}
