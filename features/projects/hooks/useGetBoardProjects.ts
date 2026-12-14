import { useAuthUser } from "@/components/providers/authProvider";
import { projectKeys } from "@/config/projectKeys";
import { getBoardProjects } from "@/services/projects";
import { useQuery } from "@tanstack/react-query";

export function useGetBoardProjects() {
  const { user } = useAuthUser();
  const userId = user?.id;

  return useQuery({
    queryKey: projectKeys.board(userId ?? ""),
    queryFn: getBoardProjects,
    enabled: !!userId,
  });
}
