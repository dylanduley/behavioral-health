"use client";

import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { clients } from "@/lib/seed";
import { useLiveClient } from "@/lib/use-live-client";

const alex = clients[0];

export function Item9Alert() {
  const d = useLiveClient(alex);
  if (!d.item9) return null;
  return (
    <Link href={`/clients/${alex.id}`} className="block">
      <Card role="alert" className="flex items-start gap-3 border-danger">
        <AlertTriangle aria-hidden className="mt-0.5 shrink-0 text-danger" />
        <div>
          <p className="font-semibold">{alex.name}: PHQ-9 item 9 endorsed</p>
          <p className="text-sm text-muted-foreground">Review risk and their safety plan. Open their page for details.</p>
        </div>
      </Card>
    </Link>
  );
}

export function NewSharedBadge() {
  const d = useLiveClient(alex);
  const n = d.shared.filter((s) => s.isNew).length;
  if (n === 0) return null;
  return <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-xs font-medium">{n} new</span>;
}
