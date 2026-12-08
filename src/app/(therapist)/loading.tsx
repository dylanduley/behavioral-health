import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div aria-busy="true" className="space-y-6">
      <span className="sr-only" role="status">Loading</span>
      <Skeleton className="h-10 w-1/3" />
      <Skeleton className="h-16" />
      <Skeleton className="h-80" />
    </div>
  );
}
