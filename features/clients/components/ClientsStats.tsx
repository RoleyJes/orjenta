"use client";

import StatsCard from "@/components/StatsCard";
import {
  Archive,
  UserRound,
  UserRoundCheck,
  UserRoundPlus,
} from "lucide-react";
import { useGetClientStats } from "../hooks/useGetClientStats";
import StatsSkeletonLoader from "@/components/StatsSkeletonLoader";

function ClientsStats() {
  const { data: clientStats, isPending } = useGetClientStats();

  return (
    <section className="mt-6 grid grid-cols-2 gap-2 md:grid-cols-4">
      {isPending ? (
        Array.from({ length: 4 }).map((_, index) => (
          <StatsSkeletonLoader key={index} />
        ))
      ) : (
        <>
          <StatsCard
            title="Total Clients"
            value={clientStats?.totalClients ?? 0}
            icon={UserRound}
            headerIconClassname="bg-brand-subtle text-brand"
          />
          <StatsCard
            title="Active Clients"
            value={clientStats?.activeClients ?? 0}
            icon={UserRoundCheck}
            headerIconClassname="bg-success-background text-success"
          />
          <StatsCard
            title="New This Month"
            value={clientStats?.newThisMonth ?? 0}
            icon={UserRoundPlus}
            headerIconClassname="bg-info-background text-info"
          />
          <StatsCard
            title="Inactive Clients"
            value={clientStats?.inactiveClients ?? 0}
            icon={Archive}
            headerIconClassname="bg-warning-background text-warning"
          />
        </>
      )}
    </section>
  );
}

export default ClientsStats;
