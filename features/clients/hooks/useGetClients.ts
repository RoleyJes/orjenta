import { getClients } from "@/services/clients";
import { useQuery } from "@tanstack/react-query";
import { GetClientsParams } from "@/types/clients";

type UseGetClientsParams = GetClientsParams & {
  userId: string | undefined;
};

export function useGetClients({
  page,
  pageSize,
  userId,
  search,
  status,
}: UseGetClientsParams) {
  return useQuery({
    queryKey: ["clients", userId, page, pageSize, search, status],
    queryFn: () => getClients({ page, pageSize, search, status }),
    enabled: !!userId,
    placeholderData: (prevData, prevQuery) =>
      prevQuery?.queryKey[1] === userId ? prevData : undefined,
  });
}
