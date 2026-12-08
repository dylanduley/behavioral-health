import { PageHeader, Section } from "@/components/page-header";
import { AgendaCard } from "@/components/agenda-card";
import { NotesThread } from "@/components/notes-thread";

export default function MessagesPage() {
  return (
    <div className="space-y-10">
      <PageHeader title="Messages" description="Short messages between sessions with Dr. Demo Therapist." />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-start lg:gap-x-8">
        <Section id="conversation" title="Conversation">
          <NotesThread viewer="client" otherName="Dr. Demo" />
        </Section>
        <AgendaCard />
      </div>
    </div>
  );
}
