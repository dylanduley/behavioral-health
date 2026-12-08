import { HomeFooter } from "@/components/home/footer";
import { HomeNav } from "@/components/home/nav";
import { Wave } from "@/components/home/wave";

export function SiteShell({ current, children }: { current?: "case-study" | "design-system"; children: React.ReactNode }) {
  return (
    <>
      <div className="texture text-white">
        <HomeNav current={current} />
        <Wave fills={["var(--wave)", "var(--background)"]} />
      </div>
      {children}
      <HomeFooter />
    </>
  );
}
