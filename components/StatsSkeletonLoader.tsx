import Skeleton from "@/components/Skeleton";

function StatsCardSkeleton() {
  return (
    <article className="bg-card border-border flex flex-col gap-2.5 rounded-xl border p-2.5">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Skeleton className="size-6 rounded-lg" />
        <Skeleton className="h-3 w-24" />
      </div>

      {/* Value */}
      <Skeleton className="h-8 w-16" />
    </article>
  );
}

export default StatsCardSkeleton;
