import { useAuthUser } from "@/components/providers/authProvider";
import { useQuery } from "@tanstack/react-query";

import { projectKeys } from "@/config/projectKeys";
import { getProjects } from "@/services/projects";
import type { GetProjectsParams } from "@/services/projects";
export function useGetProjects(params: GetProjectsParams) {
  const { user } = useAuthUser();
  const userId = user?.id;

  return useQuery({
    queryKey: projectKeys.list(userId ?? "", params),
    queryFn: () => getProjects(params),
    enabled: !!userId,
  });
}
