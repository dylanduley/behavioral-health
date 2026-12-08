"use client";

import { useEffect, useState } from "react";
import { nextSessionLabel, type Client } from "@/lib/seed";

/** Rendered after mount so the date is always relative to the viewer's today. */
export function NextSession({ client }: { client: Client }) {
  const [label, setLabel] = useState<string | null>(null);
  useEffect(() => setLabel(nextSessionLabel(client)), [client]);
  return <span suppressHydrationWarning>{label ?? " "}</span>;
}
