import { addNewClient } from "@/services/clients";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { NewClient } from "@/types/clients";

export function useAddNewClient() {
  const queryClient = useQueryClient();

  const { mutate: addClient, isPending } = useMutation({
    mutationFn: (data: NewClient) => addNewClient(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] });
      queryClient.invalidateQueries({ queryKey: ["clientStats"] });
    },
  });
  return { addClient, isPending };
}
