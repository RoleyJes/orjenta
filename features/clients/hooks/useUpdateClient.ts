import { updateClient } from "@/services/clients";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ClientUpdate } from "@/types/clients";

interface UpdateClientParams {
  clientId: string;
  data: ClientUpdate;
}

export function useUpdateClient() {
  const queryClient = useQueryClient();

  const { mutate: editClient, isPending } = useMutation({
    mutationFn: ({ clientId, data }: UpdateClientParams) =>
      updateClient({ clientId, data }),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["clients"],
      });
      queryClient.invalidateQueries({
        queryKey: ["clientStats"],
      });
    },
  });

  return { editClient, isPending };
}
