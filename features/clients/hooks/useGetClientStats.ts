import { useAuthUser } from "@/components/providers/authProvider";
import { getClientStats } from "@/services/clients";
import { useQuery } from "@tanstack/react-query";

export function useGetClientStats() {
  const { user } = useAuthUser();
  return useQuery({
    queryKey: ["clientStats", user?.id],
    queryFn: getClientStats,
    enabled: !!user?.id,
  });
}
