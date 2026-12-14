import { deleteClient as deleteClientApi } from "@/services/clients";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteClient() {
  const queryClient = useQueryClient();
  const { mutate: deleteClient, isPending } = useMutation({
    mutationFn: deleteClientApi,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["clients"],
      });
      queryClient.invalidateQueries({
        queryKey: ["clientStats"],
      });
    },
  });

  return { deleteClient, isPending };
}
