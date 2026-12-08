import { notFound } from "next/navigation";
import { clients, getClient } from "@/lib/seed";
import { SessionsView } from "./sessions-view";

export function generateStaticParams() {
  return clients.map((c) => ({ id: c.id }));
}

export default async function SessionsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = getClient(id);
  if (!c) notFound();
  return <SessionsView client={c} />;
}
