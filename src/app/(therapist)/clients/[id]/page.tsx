import Link from "next/link";
import { notFound } from "next/navigation";
import { ClipboardList, FileText, NotebookPen } from "lucide-react";
import { BackLink, pageTitle } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { NextSession } from "@/components/next-session";
import { clients, getClient } from "@/lib/seed";
import { ClientExtras } from "./client-extras";
import { ClientLiveSections } from "./live-sections";

export function generateStaticParams() {
  return clients.map((c) => ({ id: c.id }));
}

const jump = [
  ["#overview", "Overview"],
  ["#goals", "Goals"],
  ["#homework", "Assigned work"],
  ["#shared", "Shared"],
  ["#notes", "Messages"],
] as const;

export default async function ClientDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = getClient(id);
  if (!c) notFound();

  return (
    <div className="space-y-8">
      <header className="space-y-5">
        <BackLink href="/dashboard" label="Caseload" />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-5">
          <div className="flex min-w-0 flex-1 items-center gap-5">
            <span aria-hidden className="flex size-16 shrink-0 items-center justify-center rounded-full bg-accent text-xl font-semibold text-primary ring-1 ring-border md:size-20 md:text-2xl">{c.initials}</span>
            <div className="min-w-0">
              <h1 className={pageTitle}>{c.name}</h1>
              <p className="mt-1 text-muted-foreground">{c.pronouns} · Client since {c.since}</p>
              <p className="text-sm text-muted-foreground">Next session <NextSession client={c} /> · Focus: {c.focus}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href={`/clients/${c.id}/prep`} className={buttonVariants()}><ClipboardList aria-hidden size={16} /> Session prep</Link>
            <Link href={`/clients/${c.id}/sessions`} className={buttonVariants({ variant: "outline" })}><NotebookPen aria-hidden size={16} /> Session notes</Link>
            <Link href={`/clients/${c.id}/summary`} className={buttonVariants({ variant: "outline" })}><FileText aria-hidden size={16} /> Summary</Link>
          </div>
        </div>
      </header>
      <nav aria-label="On this page" className="sticky top-16 z-10 -mx-4 flex gap-1 overflow-x-auto border-b border-border bg-background/90 px-4 py-2 backdrop-blur md:top-0 md:mx-0 md:px-0">
        {jump.map(([href, label]) => (
          <a key={href} href={href} className="whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground">{label}</a>
        ))}
      </nav>

      <ClientLiveSections client={c} />
      <ClientExtras client={c} />
    </div>
  );
}
