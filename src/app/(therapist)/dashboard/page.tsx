import { PageHeader } from "@/components/page-header";
import { InviteClient } from "@/components/invite-client";
import { Caseload } from "./caseload";
import { UpcomingSessions } from "./upcoming";

export default function DashboardPage() {
  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Clinician dashboard" title="Caseload" description="All clients are synthetic. Alex's data is live from the client app." />
      <Caseload upcoming={<UpcomingSessions />} />
      <InviteClient />
    </div>
  );
}
