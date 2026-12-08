import { TherapistShell } from "@/components/therapist-shell";

export default function TherapistLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TherapistShell>{children}</TherapistShell>
    </>
  );
}
