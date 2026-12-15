import { supabase } from "@/lib/supabase/client";
import type {
  NewProject,
  Project,
  ProjectStatus,
  ProjectUpdate,
  ProjectWithClient,
} from "@/types/projects";

export interface GetProjectsParams {
  page: number;
  pageSize: number;
  search?: string;
  status?: ProjectStatus | "all";
}

// Get List view projects (all projects)
export async function getProjects({
  page,
  pageSize,
  search,
  status = "all",
}: GetProjectsParams) {
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from("projects")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false });

  if (search?.trim()) {
    query = query.ilike("name", `%${search.trim()}%`);
  }

  if (status !== "all") {
    query = query.eq("status", status);
  }

  const { data, error, count } = await query.range(from, to);

  if (error) throw error;

  const projects = data as Project[];
  const totalCount = count ?? 0;

  return {
    projects,
    totalCount,
    totalPages: Math.ceil(totalCount / pageSize),
  };
}

// Get Kanban board projects (excluding cancelled)
export async function getBoardProjects(): Promise<ProjectWithClient[]> {
  const { data, error } = await supabase
    .from("projects")
    .select(
      `
      *,
      client:clients!projects_client_owner_fkey (
        name
      )
    `,
    )
    .in("status", ["planning", "in_progress", "on_hold", "completed"])
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

// Create project
export async function addNewProject(data: NewProject) {
  const { data: project, error } = await supabase
    .from("projects")
    .insert(data)
    .select()
    .single();

  if (error) throw error;

  return project as Project;
}

// Update project
export async function updateProject({
  projectId,
  data,
}: {
  projectId: string;
  data: ProjectUpdate;
}) {
  const { data: project, error } = await supabase
    .from("projects")
    .update(data)
    .eq("id", projectId)
    .select()
    .single();

  if (error) throw error;

  return project as Project;
}

// Delete project
export async function deleteProject(projectId: string) {
  const { error } = await supabase
    .from("projects")
    .delete()
    .eq("id", projectId);

  if (error) throw error;
}
